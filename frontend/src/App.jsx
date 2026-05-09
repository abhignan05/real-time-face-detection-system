import { useEffect, useRef, useState } from "react";

import "./App.css";


function App() {

    const videoRef = useRef(null);

    const canvasRef = useRef(null);

    const [connectionStatus, setConnectionStatus] =
        useState("Connecting...");

    const [frameCount, setFrameCount] = useState(0);

    const [processedFrame, setProcessedFrame] =
        useState("");

    const [roiData, setRoiData] = useState([]);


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

        websocket.onmessage = (event) => {

            const response = JSON.parse(event.data);

            setProcessedFrame(
                `data:image/jpeg;base64,${response.frame}`
            );

            setRoiData(response.roi);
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

        }, 150);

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

                <p>
                    Faces Detected:
                    <span> {roiData.length}</span>
                </p>

            </div>


            <div className="video-container">

                <div>

                    <h2>Raw Webcam Feed</h2>

                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="video-feed"
                    />

                </div>


                <div>

                    <h2>Processed Feed</h2>

                    {
                        processedFrame && (

                            <img
                                src={processedFrame}
                                alt="Processed"
                                className="video-feed"
                            />
                        )
                    }

                </div>

            </div>


            <div className="roi-panel">

                <h2>ROI Coordinates</h2>

                <pre>
                    {JSON.stringify(roiData, null, 2)}
                </pre>

            </div>


            <canvas
                ref={canvasRef}
                style={{ display: "none" }}
            />

        </div>
    );
}

export default App;