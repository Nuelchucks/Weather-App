
    const nameInput = document.getElementById('search2');
    const nameBtn = document.getElementById('btn2');
    const searchBtn = document.getElementById('btn');
    const cityInputDiv = document.getElementById('cityInput');
    const display = document.getElementById('display');
    const apiKey = 'b368c2a3665140749f9143953251709';
    const welcomeUser = document.getElementById('welcome');
    
    const storedUser = localStorage.getItem("userName");
      if (storedUser) {
        const userName = storedUser.replace(/^Welcome\s*/, '');
        welcomeUser.textContent = userName;
      } else {
        welcomeUser.textContent = "Guest";
      }

    searchBtn.addEventListener('click', () => {
      let input = document.getElementById('search').value.trim();

      if (input === '') {
        alert('Enter a city!');
        return;
      }

      fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${input}&aqi=no`)
        .then(res => res.json())
        .then(data => {
          const storedName = localStorage.getItem("userName");
          
          display.innerHTML = `
            <div class="col-12 d-flex justify-content-center">
              <div class="card shadow rounded-4 p-4 bg-light bg-opacity-75 ms-4" style="max-width: 400px; width: 100%;">
                <div class="text-center mb-3">
                  <h4 class="fw-bold text-success">Hello, ${storedName}</h4>
                  <h3 class="fw-bold">${data.location.country}</h3>
                  <p class="text-muted">${data.location.region}</p>
                  <p class="text-muted">${data.location.localtime}</p>
                </div>
                <ul class="list-group">
                  <li class="list-group-item d-flex justify-content-between">
                    <span>Temperature</span>
                    <span>${data.current.temp_c}°C</span>
                  </li>
                  <li class="list-group-item d-flex justify-content-between">
                    <span>Humidity</span>
                    <span>${data.current.humidity}%</span>
                  </li>
                </ul>
              </div>
            </div>
          `;
        })
        .catch(err => {
          console.error(err);
          alert('Error fetching weather data!');
        });
    });