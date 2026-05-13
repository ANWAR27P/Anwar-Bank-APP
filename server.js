import express from 'express';
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <body id="bg" style="background:#1a1a1a; color:white; text-align:center; padding:100px; transition: 0.8s; font-family: Arial;">
            
            <div style="background: rgba(255,255,255,0.1); padding: 40px; border-radius: 20px; display: inline-block; backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.2); box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
                <h1 id="title" style="font-size: 3rem; margin-bottom: 10px;">Welcome Anwar 🔥</h1>
                <p id="quote" style="font-size: 1.2rem; color: #ddd;">"Programming is building your own world."</p>
                
                <h2 style="font-size: 2rem; margin: 20px 0;">Clicks: <span id="count" style="color: #00ffcc; text-shadow: 0 0 10px #00ffcc;">0</span></h2>
                
                <button onclick="updatePage()" style="padding:15px 40px; font-size:20px; cursor:pointer; border-radius:50px; border:none; background:white; color:black; font-weight:bold; transition: 0.3s; box-shadow: 0 5px 15px rgba(255,255,255,0.2);">
                    Magic Button ✨
                </button>
            </div>

            <script>
                let counter = 0;
                const messages = [
                    "You are a coding beast! 🦁",
                    "Node.js is your playground 🎢",
                    "Keep going, Anwar! 🚀",
                    "Visual Studio Code is Power 💻"
                ];

                function updatePage() {
                    counter++;
                    document.getElementById('count').innerText = counter;

                    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
                    document.getElementById('bg').style.background = randomColor;

                    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
                    document.getElementById('quote').innerText = randomMsg;
                }
            </script>
        </body>
    `);
});

app.listen(3000, () => console.log('Server is running at http://localhost:3000'));