/* =========================================================
   FLIGHT DATA TRACKER
   Professional Dashboard JavaScript
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* -----------------------------------------------------
       SAMPLE FLIGHT DATA
    ----------------------------------------------------- */

    const flights = [
        {
            flight: "AI101",
            airline: "Air India",
            origin: "Delhi",
            destination: "Mumbai",
            departure: "10:30 AM",
            arrival: "12:45 PM",
            status: "On Time"
        },
        {
            flight: "6E202",
            airline: "IndiGo",
            origin: "Bengaluru",
            destination: "Delhi",
            departure: "11:15 AM",
            arrival: "02:05 PM",
            status: "In Air"
        },
        {
            flight: "UK303",
            airline: "Vistara",
            origin: "Mumbai",
            destination: "Chennai",
            departure: "01:20 PM",
            arrival: "03:15 PM",
            status: "Delayed"
        },
        {
            flight: "SG404",
            airline: "SpiceJet",
            origin: "Hyderabad",
            destination: "Kolkata",
            departure: "02:10 PM",
            arrival: "04:30 PM",
            status: "In Air"
        },
        {
            flight: "AI505",
            airline: "Air India",
            origin: "Chennai",
            destination: "Delhi",
            departure: "03:45 PM",
            arrival: "06:35 PM",
            status: "On Time"
        },
        {
            flight: "6E606",
            airline: "IndiGo",
            origin: "Kolkata",
            destination: "Mumbai",
            departure: "04:30 PM",
            arrival: "07:10 PM",
            status: "On Time"
        },
        {
            flight: "IX707",
            airline: "Air India Express",
            origin: "Kochi",
            destination: "Bengaluru",
            departure: "05:15 PM",
            arrival: "06:35 PM",
            status: "Delayed"
        },
        {
            flight: "SG808",
            airline: "SpiceJet",
            origin: "Pune",
            destination: "Hyderabad",
            departure: "06:00 PM",
            arrival: "07:25 PM",
            status: "Cancelled"
        }
    ];

    /* -----------------------------------------------------
       DOM ELEMENTS
    ----------------------------------------------------- */

    const flightTable = document.getElementById("flightTable");

    const flightInput = document.getElementById("flightInput");

    const searchBtn = document.getElementById("searchBtn");

    const totalFlights = document.getElementById("totalFlights");

    const onTimeFlights = document.getElementById("onTimeFlights");

    const delayedFlights = document.getElementById("delayedFlights");

    const cancelledFlights = document.getElementById("cancelledFlights");

    const statusChart = document.getElementById("statusChart");

    const routeChart = document.getElementById("routeChart");


    /* -----------------------------------------------------
       STATUS CLASS
    ----------------------------------------------------- */

    function getStatusClass(status) {

        switch (status.toLowerCase()) {

            case "on time":
                return "status-on-time";

            case "in air":
                return "status-in-air";

            case "delayed":
                return "status-delayed";

            case "cancelled":
                return "status-cancelled";

            default:
                return "";
        }
    }


    /* -----------------------------------------------------
       CREATE STATUS BADGE
    ----------------------------------------------------- */

    function createStatusBadge(status) {

        return `
            <span class="status-badge ${getStatusClass(status)}">
                ${status}
            </span>
        `;
    }


    /* -----------------------------------------------------
       DISPLAY FLIGHTS
    ----------------------------------------------------- */

    function displayFlights(data) {

        if (!data.length) {

            flightTable.innerHTML = `
                <tr>
                    <td colspan="7">
                        <div class="loading">
                            No flights found
                        </div>
                    </td>
                </tr>
            `;

            return;
        }


        flightTable.innerHTML = data.map(flight => {

            return `
                <tr>

                    <td>
                        <strong>${flight.flight}</strong>
                    </td>

                    <td>
                        ${flight.airline}
                    </td>

                    <td>
                        ${flight.origin}
                    </td>

                    <td>
                        ${flight.destination}
                    </td>

                    <td>
                        ${flight.departure}
                    </td>

                    <td>
                        ${flight.arrival}
                    </td>

                    <td>
                        ${createStatusBadge(flight.status)}
                    </td>

                </tr>
            `;

        }).join("");
    }


    /* -----------------------------------------------------
       ANIMATED COUNTER
    ----------------------------------------------------- */

    function animateCounter(element, target) {

        if (!element) {
            return;
        }

        let current = 0;

        const duration = 1000;

        const startTime = performance.now();


        function updateCounter(currentTime) {

            const elapsed = currentTime - startTime;

            const progress = Math.min(elapsed / duration, 1);

            const easedProgress =
                1 - Math.pow(1 - progress, 3);

            current =
                Math.floor(target * easedProgress);

            element.textContent = current;

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                element.textContent = target;
            }
        }


        requestAnimationFrame(updateCounter);
    }


    /* -----------------------------------------------------
       UPDATE STATISTICS
    ----------------------------------------------------- */

    function updateStatistics(data) {

        const total = data.length;

        const onTime = data.filter(
            flight => flight.status === "On Time"
        ).length;

        const delayed = data.filter(
            flight => flight.status === "Delayed"
        ).length;

        const cancelled = data.filter(
            flight => flight.status === "Cancelled"
        ).length;


        animateCounter(totalFlights, total);

        animateCounter(onTimeFlights, onTime);

        animateCounter(delayedFlights, delayed);

        animateCounter(cancelledFlights, cancelled);
    }


    /* -----------------------------------------------------
       CREATE STATUS ANALYTICS
    ----------------------------------------------------- */

    function createStatusAnalytics(data) {

        const total = data.length;

        if (!total) {

            statusChart.innerHTML =
                "No flight data available.";

            return;
        }


        const statuses = {

            "On Time": data.filter(
                flight => flight.status === "On Time"
            ).length,

            "In Air": data.filter(
                flight => flight.status === "In Air"
            ).length,

            "Delayed": data.filter(
                flight => flight.status === "Delayed"
            ).length,

            "Cancelled": data.filter(
                flight => flight.status === "Cancelled"
            ).length
        };


        statusChart.innerHTML =
            Object.entries(statuses).map(
                ([status, count]) => {

                    const percentage =
                        Math.round((count / total) * 100);

                    return `
                        <div class="analytics-bar">

                            <div class="analytics-label">

                                <span>
                                    ${status}
                                </span>

                                <span>
                                    ${count} (${percentage}%)
                                </span>

                            </div>

                            <div class="bar-background">

                                <div
                                    class="bar-fill"
                                    data-width="${percentage}%"
                                ></div>

                            </div>

                        </div>
                    `;
                }
            ).join("");


        animateBars(statusChart);
    }


    /* -----------------------------------------------------
       CREATE ROUTE ANALYTICS
    ----------------------------------------------------- */

    function createRouteAnalytics(data) {

        const routes = {};


        data.forEach(flight => {

            const route =
                `${flight.origin} → ${flight.destination}`;

            routes[route] =
                (routes[route] || 0) + 1;

        });


        const sortedRoutes =
            Object.entries(routes)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5);


        if (!sortedRoutes.length) {

            routeChart.innerHTML =
                "No route data available.";

            return;
        }


        const maximum =
            sortedRoutes[0][1];


        routeChart.innerHTML =
            sortedRoutes.map(
                ([route, count]) => {

                    const percentage =
                        Math.round((count / maximum) * 100);

                    return `
                        <div class="analytics-bar">

                            <div class="analytics-label">

                                <span>
                                    ${route}
                                </span>

                                <span>
                                    ${count}
                                </span>

                            </div>

                            <div class="bar-background">

                                <div
                                    class="bar-fill"
                                    data-width="${percentage}%"
                                ></div>

                            </div>

                        </div>
                    `;
                }
            ).join("");


        animateBars(routeChart);
    }


    /* -----------------------------------------------------
       ANIMATE ANALYTICS BARS
    ----------------------------------------------------- */

    function animateBars(container) {

        const bars =
            container.querySelectorAll(".bar-fill");


        bars.forEach((bar, index) => {

            bar.style.width = "0%";


            setTimeout(() => {

                bar.style.width =
                    bar.dataset.width;

            }, index * 150);

        });
    }


    /* -----------------------------------------------------
       SEARCH FLIGHTS
    ----------------------------------------------------- */

    function searchFlights() {

        const query =
            flightInput.value.trim().toLowerCase();


        if (!query) {

            displayFlights(flights);

            updateStatistics(flights);

            createStatusAnalytics(flights);

            createRouteAnalytics(flights);

            return;
        }


        const filteredFlights =
            flights.filter(flight => {

                return (
                    flight.flight.toLowerCase().includes(query) ||
                    flight.airline.toLowerCase().includes(query) ||
                    flight.origin.toLowerCase().includes(query) ||
                    flight.destination.toLowerCase().includes(query) ||
                    flight.status.toLowerCase().includes(query)
                );

            });


        displayFlights(filteredFlights);

        updateStatistics(filteredFlights);

        createStatusAnalytics(filteredFlights);

        createRouteAnalytics(filteredFlights);


        /* Smooth scroll to results */

        document.querySelector(".flight-section")
            ?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
    }


    /* -----------------------------------------------------
       SEARCH BUTTON
    ----------------------------------------------------- */

    searchBtn.addEventListener("click", () => {

        searchBtn.textContent = "Searching...";

        searchBtn.disabled = true;


        setTimeout(() => {

            searchFlights();

            searchBtn.textContent = "Search Flight";

            searchBtn.disabled = false;

        }, 500);
    });


    /* -----------------------------------------------------
       ENTER KEY SEARCH
    ----------------------------------------------------- */

    flightInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            searchBtn.click();
        }
    });


    /* -----------------------------------------------------
       CLEAR SEARCH
    ----------------------------------------------------- */

    flightInput.addEventListener("input", () => {

        if (flightInput.value.trim() === "") {

            displayFlights(flights);

            updateStatistics(flights);

            createStatusAnalytics(flights);

            createRouteAnalytics(flights);
        }
    });


    /* -----------------------------------------------------
       INITIALIZE DASHBOARD
    ----------------------------------------------------- */

    displayFlights(flights);

    updateStatistics(flights);

    createStatusAnalytics(flights);

    createRouteAnalytics(flights);


    /* -----------------------------------------------------
       TABLE ROW CLICK EFFECT
    ----------------------------------------------------- */

    document.addEventListener("click", event => {

        const row =
            event.target.closest("tbody tr");

        if (!row) {
            return;
        }


        row.style.transform = "scale(0.99)";


        setTimeout(() => {

            row.style.transform = "";

        }, 150);
    });


    /* -----------------------------------------------------
       CONSOLE MESSAGE
    ----------------------------------------------------- */

    console.log(
        "✈ Flight Data Tracker initialized successfully."
    );

});