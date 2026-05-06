import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {

    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    const [connectionStatus, setConnectionStatus] =
        useState("Connecting...");

    const [frameCount, setFrameCount] = useState(0);

    useEffect(() => {

        const websocket =
            new WebSocket("ws://localhost:8000/ws/video");

        websocket.onopen = () => {

            setConnectionStatus("Connected");

            startStreaming(websocket);
        };

        websocket.onclose = () => {

            setConnectionStatus("Disconnected");
        };

        return () => websocket.close();

    }, []);

    async function startCamera() {

        const stream =
            await navigator.mediaDevices.getUserMedia({
                video: true
            });

        videoRef.current.srcObject = stream;
    }

    async function startStreaming(websocket) {

        await startCamera();

        const canvas = canvasRef.current;

        const context = canvas.getContext("2d");

        setInterval(() => {

            const video = videoRef.current;

            if (!video.videoWidth) return;

            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            context.drawImage(
                video,
                0,
                0,
                canvas.width,
                canvas.height
            );

            canvas.toBlob((blob) => {

                websocket.send(blob);

                setFrameCount((prev) => prev + 1);

            }, "image/jpeg");

        }, 100);

    }

    return (

        <div className="container">

            <h1>
                Real-Time Face Detection System
            </h1>

            <div className="status-card">

                <p>
                    WebSocket Status:
                    <span> {connectionStatus}</span>
                </p>

                <p>
                    Frames Sent:
                    <span> {frameCount}</span>
                </p>

            </div>

            <video
                ref={videoRef}
                autoPlay
                playsInline
                className="video-feed"
            />

            <canvas
                ref={canvasRef}
                style={{ display: "none" }}
            />

        </div>
    );
}

export default App;