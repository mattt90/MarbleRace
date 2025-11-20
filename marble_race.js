const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreboard = document.getElementById('scoreboard');

const canvasHeight = canvas.height + 10; // can be done better??

const marbleRadius = 5;

let finishedMarbles = [];

const obsticles = [{
        x: 100,
        y: 200,
        length: 20
    },
    {
        x: 150,
        y: 200,
        length: 20
    },
    {
        x: 200,
        y: 200,
        length: 20
    },
    {
        x: 250,
        y: 200,
        length: 20
    },
    {
        x: 300,
        y: 200,
        length: 20
    },
    {
        x: 350,
        y: 200,
        length: 20
    },
    {
        x: 300,
        y: 200,
        length: 20
    },
    {
        x: 400,
        y: 200,
        length: 20
    },
    {
        x: 450,
        y: 200,
        length: 20
    },
    {
        x: 500,
        y: 200,
        length: 20
    }]

const marbles = [{
        x: Math.random() * canvas.width,
        y: 0,
        radius: marbleRadius,
        color: 'blue',
        velocityX: 1,
        velocityY: 0
    },
    {
        x: Math.random() * canvas.width,
        y: 0,
        radius: marbleRadius,
        color: 'red',
        velocityX: 1,
        velocityY: 0
    },
    {
        x: Math.random() * canvas.width,
        y: 0,
        radius: marbleRadius,
        color: 'yellow',
        velocityX: 1,
        velocityY: 0
    },
    {
        x: Math.random() * canvas.width,
        y: 0,
        radius: marbleRadius,
        color: 'green',
        velocityX: 1,
        velocityY: 0
    }]

// Function to draw the marble
function drawMarble(marble) {
    ctx.beginPath();
    ctx.arc(marble.x, marble.y, marble.radius, 0, Math.PI * 2);
    ctx.fillStyle = marble.color;
    ctx.fill();
    ctx.closePath();
}

function drawObsticle(obsticle) {
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 5;

    // draw a red line
    ctx.beginPath();
    ctx.moveTo(obsticle.x, obsticle.y);
    ctx.lineTo(obsticle.x + obsticle.length, obsticle.y);
    ctx.stroke();
}

function marblesIntersect(marble1, marble2) {
    const dx = marble1.x - marble2.x;
    const dy = marble1.y - marble2.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return distance < marble1.radius + marble2.radius;
}

function marbleCollision(marbles) {
    for (let i = 0; i < marbles.length; i++) {
        for (let j = i + 1; j < marbles.length; j++) {
            if (marblesIntersect(marbles[i], marbles[j])) {
                marbles[i].velocityX *= -1;
                marbles[j].velocityX *= -1;
                // TODO: needs work
                //return true; // If any pair intersects, return true
            }
        }
    }
    //return false; // No intersections found
}

function obsticleCollision(marble, obsticles) {
    for (let i = 0; i < obsticles.length; i++) {
        let obsticle = obsticles[i];
        if ((marble.y + marble.radius) >= (obsticle.y - 5) && (marble.y + marble.radius) <= (obsticle.y + 5) && marble.x >= obsticle.x && marble.x <= (obsticle.x + obsticle.length)) {
            // TODO: something is wrong with the if statement
            marble.velocityY *= -0.5;
            return;
        }
    }
}

function updateMarbles() {
    marbleCollision(marbles);

    // Move marbles and update their positions
    for (let i = 0; i < marbles.length; i++) {
        const marble = marbles[i];

        marble.x += marble.velocityX;
        marble.y += marble.velocityY;

        marble.velocityY += 0.1;

        // Reverse velocity on collision with walls
        if ((marble.x + marble.radius) > canvas.width || marble.x - marble.radius < 0) {
            marble.velocityX *= -1;
        }

        obsticleCollision(marble, obsticles);

        
        // Reset marble position if it falls off the bottom
        if (marble.y + marble.radius > canvasHeight) {
            if (finishedMarbles.indexOf(marble) === -1) {
                finishedMarbles.push(marble);
            }
            //marble.x = Math.random() * canvas.width;
            //marble.y = 0;
            //marble.velocityX = Math.random() * 4 - 2;
            //marble.velocityY = 0;
        }

        // Draw marble
        drawMarble(marble);
    }
}

function update() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvasHeight);

    updateMarbles();
    for (let i = 0; i < obsticles.length; i++) {
        drawObsticle(obsticles[i]);
    }

    if (finishedMarbles !== 0 && finishedMarbles.length === marbles.length) {
        for (let i = 0; i < finishedMarbles.length; i++) {
            let e = document.createElement("li");
            e.innerText = finishedMarbles[i].color;
            scoreboard.appendChild(e);
        }
        console.log("Finished");
        console.log(finishedMarbles);
    }
    else {
        requestAnimationFrame(update);
    }
}

requestAnimationFrame(update);
