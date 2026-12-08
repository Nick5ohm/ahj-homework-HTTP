export default class TicketForm {
  constructor() {
    this.modalOverlay = null;
    this.handleKeyDown = this.handleKeyDown.bind(this);
  }

  handleKeyDown(e) {
    if (e.key === 'Escape') {
      this.close();
    }
  }

  bindOverlayClose(overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        this.close();
      }
    });
    document.addEventListener('keydown', this.handleKeyDown);
  }

  openFormModal({ title, name = '', description = '', onSubmit }) {
    this.close();

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal">
        <h2 class="modal-title">${title}</h2>
        <form class="ticket-form">
          <div class="form-group">
            <label class="form-label" for="ticket-name">Краткое описание</label>
            <input id="ticket-name" class="form-input" name="name" type="text" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="ticket-desc">Подробное описание</label>
            <textarea id="ticket-desc" class="form-textarea" name="description"></textarea>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn cancel-btn">Отмена</button>
            <button type="submit" class="btn submit-btn">Ок</button>
          </div>
        </form>
      </div>
    `;

    const form = overlay.querySelector('.ticket-form');
    const nameInput = overlay.querySelector('[name="name"]');
    const descInput = overlay.querySelector('[name="description"]');

    nameInput.value = name;
    descInput.value = description;

    overlay.querySelector('.cancel-btn').addEventListener('click', () => this.close());
    this.bindOverlayClose(overlay);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const trimmedName = nameInput.value.trim();
      if (!trimmedName) return;
      onSubmit({
        name: trimmedName,
        description: descInput.value.trim(),
      });
      this.close();
    });

    document.body.appendChild(overlay);
    this.modalOverlay = overlay;
    nameInput.focus();
  }

  openDeleteModal(onConfirm) {
    this.close();

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal">
        <h2 class="modal-title">Удалить тикет</h2>
        <p class="modal-text">
          Вы уверены, что хотите удалить тикет? Это действие необратимо.
        </p>
        <div class="modal-footer">
          <button type="button" class="btn cancel-btn">Отмена</button>
          <button type="button" class="btn confirm-btn">Ок</button>
        </div>
      </div>
    `;

    overlay.querySelector('.cancel-btn').addEventListener('click', () => this.close());
    this.bindOverlayClose(overlay);

    overlay.querySelector('.confirm-btn').addEventListener('click', () => {
      onConfirm();
      this.close();
    });

    document.body.appendChild(overlay);
    this.modalOverlay = overlay;
  }

  close() {
    document.removeEventListener('keydown', this.handleKeyDown);
    if (this.modalOverlay) {
      this.modalOverlay.remove();
      this.modalOverlay = null;
    }
  }
}
