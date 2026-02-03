import React from "react";
import "./App.css";
import "react-bootstrap";
import { Button, Container } from "react-bootstrap";

function App(): React.JSX.Element {
    return (
        <div className="App">
            <header className="App-header">
                UM COS420 with React Hooks and TypeScript
            </header>
            <h1>Hello World</h1>
            <img src="../assets/images/Ashen2.jpg" alt="A picture of my cat" />
            <ul>
                <li>First thing</li>
                <li>Another thing</li>
                <li>A third item</li>
            </ul>
            <Button
                onClick={() => {
                    console.log("Hello World!");
                }}
            >
                Log Hello World
            </Button>
            <div>
                <Container style={{ display: "flex" }}>
                    <div
                        style={{
                            width: 50,
                            height: 50,
                            backgroundColor: "red",
                        }}
                    />
                    <div
                        style={{
                            width: 50,
                            height: 50,
                            backgroundColor: "red",
                        }}
                    />
                    <div
                        style={{
                            width: 50,
                            height: 50,
                            backgroundColor: "red",
                        }}
                    />
                </Container>
            </div>
            <p>
                Edit <code>src/App.tsx</code> and save. This page will
                automatically reload. William Felkay
            </p>
        </div>
    );
}

export default App;
