const clock = document.getElementById('clock');

    // 1. ADD THE NUMBERS 1-12
    for (let i = 1; i <= 12; i++) {
      const numberElement = document.createElement('div');
      numberElement.className = 'number';
      
      // Rotate the container to the right spot
      // 360 degrees / 12 numbers = 30 degrees per number
      numberElement.style.transform = `rotate(${i * 30}deg)`;
      
      // Create the actual number text
      // We rotate it BACK so the number doesn't look upside down!
      numberElement.innerHTML = `<span style="display:inline-block; transform:rotate(-${i * 30}deg)">${i}</span>`;
      
      clock.appendChild(numberElement);
    }

    // 2. MAKE THE HANDS MOVE
    function updateClock() {
      const now = new Date();
      const seconds = now.getSeconds();
      const minutes = now.getMinutes();
      const hours = now.getHours();

      const secDegrees = (seconds * 6);
      const minDegrees = (minutes * 6) + (seconds / 10);
      const hourDegrees = (hours * 30) + (minutes / 2);

      document.getElementById('sec-hand').style.transform = `translateX(-50%) rotate(${secDegrees}deg)`;
      document.getElementById('min-hand').style.transform = `translateX(-50%) rotate(${minDegrees}deg)`;
      document.getElementById('hour-hand').style.transform = `translateX(-50%) rotate(${hourDegrees}deg)`;
    }

    setInterval(updateClock, 1000);
    updateClock();