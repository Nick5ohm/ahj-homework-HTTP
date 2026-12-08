import Ticket from './Ticket';
import TicketView from './TicketView';
import TicketForm from './TicketForm';

export default class HelpDesk {
  constructor(container, ticketService) {
    if (!(container instanceof HTMLElement)) {
      throw new Error('This is not HTML element!');
    }
    this.container = container;
    this.ticketService = ticketService;
    this.ticketView = new TicketView();
    this.ticketForm = new TicketForm();
    this.tickets = [];
  }

  init() {
    this.renderLayout();
    this.bindEvents();
    this.loadTickets();
  }

  renderLayout() {
    this.container.innerHTML = `
      <div class="helpdesk-container">
        <header class="helpdesk-header">
          <button type="button" class="btn add-ticket-btn">Добавить тикет</button>
        </header>
        <div class="loader-wrapper hidden">
          <div class="loader"></div>
        </div>
        <main class="tickets-list"></main>
      </div>
    `;

    this.addBtn = this.container.querySelector('.add-ticket-btn');
    this.listEl = this.container.querySelector('.tickets-list');
    this.loaderEl = this.container.querySelector('.loader-wrapper');
  }

  toggleLoader(show) {
    if (show) {
      this.loaderEl.classList.remove('hidden');
    } else {
      this.loaderEl.classList.add('hidden');
    }
  }

  bindEvents() {
    this.addBtn.addEventListener('click', () => {
      this.ticketForm.openFormModal({
        title: 'Добавить тикет',
        onSubmit: ({ name, description }) => {
          this.toggleLoader(true);
          this.ticketService.create({ name, description, status: false }, (err) => {
            if (err) {
              console.error(err);
              this.toggleLoader(false);
              return;
            }
            this.loadTickets();
          });
        },
      });
    });

    this.listEl.addEventListener('click', (e) => {
      const ticketEl = e.target.closest('.ticket-item');
      if (!ticketEl) return;

      const { id } = ticketEl.dataset;
      const ticket = this.tickets.find((item) => String(item.id) === String(id));
      if (!ticket) return;

      if (e.target.closest('.ticket-status')) {
        this.toggleStatus(ticket);
        return;
      }

      if (e.target.closest('.edit-btn')) {
        this.editTicket(ticket);
        return;
      }

      if (e.target.closest('.delete-btn')) {
        this.deleteTicket(ticket.id);
        return;
      }

      this.toggleDescription(ticketEl, ticket.id);
    });
  }

  loadTickets() {
    this.toggleLoader(true);
    this.ticketService.list((err, data) => {
      this.toggleLoader(false);
      if (err) {
        console.error(err);
        return;
      }
      this.tickets = data.map((item) => new Ticket(item));
      this.renderTickets();
    });
  }

  renderTickets() {
    this.listEl.innerHTML = '';
    this.tickets.forEach((ticket) => {
      const el = this.ticketView.render(ticket);
      this.listEl.appendChild(el);
    });
  }

  toggleStatus(ticket) {
    this.toggleLoader(true);
    this.ticketService.update(ticket.id, { status: !ticket.status }, (err) => {
      if (err) {
        console.error(err);
        this.toggleLoader(false);
        return;
      }
      this.loadTickets();
    });
  }

  editTicket(ticket) {
    this.toggleLoader(true);
    this.ticketService.get(ticket.id, (err, fullTicket) => {
      this.toggleLoader(false);
      if (err) {
        console.error(err);
        return;
      }
      this.ticketForm.openFormModal({
        title: 'Изменить тикет',
        name: fullTicket.name,
        description: fullTicket.description,
        onSubmit: ({ name, description }) => {
          this.toggleLoader(true);
          this.ticketService.update(ticket.id, { name, description }, (updateErr) => {
            if (updateErr) {
              console.error(updateErr);
              this.toggleLoader(false);
              return;
            }
            this.loadTickets();
          });
        },
      });
    });
  }

  deleteTicket(id) {
    this.ticketForm.openDeleteModal(() => {
      this.toggleLoader(true);
      this.ticketService.delete(id, (err) => {
        if (err) {
          console.error(err);
          this.toggleLoader(false);
          return;
        }
        this.loadTickets();
      });
    });
  }

  toggleDescription(ticketEl, id) {
    const descEl = ticketEl.querySelector('.ticket-description');
    if (!descEl.classList.contains('hidden')) {
      descEl.classList.add('hidden');
      return;
    }

    this.toggleLoader(true);
    this.ticketService.get(id, (err, fullTicket) => {
      this.toggleLoader(false);
      if (err) {
        console.error(err);
        return;
      }
      descEl.textContent = fullTicket.description || 'Описание отсутствует';
      descEl.classList.remove('hidden');
    });
  }
}
