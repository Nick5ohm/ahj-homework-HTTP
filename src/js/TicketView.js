export default class TicketView {
  static formatDate(timestamp) {
    const date = new Date(timestamp);
    const pad = (num) => String(num).padStart(2, '0');
    const day = pad(date.getDate());
    const month = pad(date.getMonth() + 1);
    const year = String(date.getFullYear()).slice(-2);
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());
    return `${day}.${month}.${year} ${hours}:${minutes}`;
  }

  render(ticket) {
    const item = document.createElement('div');
    item.className = 'ticket-item';
    item.dataset.id = ticket.id;

    item.innerHTML = `
      <div class="ticket-main">
        <div class="ticket-left">
          <button type="button" class="ticket-status ${ticket.status ? 'done' : ''}" title="Статус"></button>
          <span class="ticket-name"></span>
        </div>
        <div class="ticket-right">
          <span class="ticket-date">${TicketView.formatDate(ticket.created)}</span>
          <div class="ticket-actions">
            <button type="button" class="action-btn edit-btn" title="Редактировать">✎</button>
            <button type="button" class="action-btn delete-btn" title="Удалить">x</button>
          </div>
        </div>
      </div>
      <div class="ticket-description hidden"></div>
    `;

    item.querySelector('.ticket-name').textContent = ticket.name;
    return item;
  }
}
