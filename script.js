document.addEventListener('DOMContentLoaded', function () {

    var calendarEl = document.getElementById('calendar');

    var calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: 'dayGridMonth',
        selectable: true,

        dateClick: function(info) {
            let title = prompt("Escribe tu tarea:");

            if (title) {
                calendar.addEvent({
                    title: title,
                    start: info.dateStr
                });
            }
        }
    });

    calendar.render();
});
