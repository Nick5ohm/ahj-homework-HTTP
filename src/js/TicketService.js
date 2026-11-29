import createRequest from './api/createRequest';

export default class TicketService {
  constructor(baseUrl = 'http://localhost:7070') {
    this.baseUrl = baseUrl;
  }

  list(callback) {
    createRequest({
      url: `${this.baseUrl}/?method=allTickets`,
      method: 'GET',
    })
      .then((data) => callback(null, data))
      .catch((err) => callback(err));
  }

  get(id, callback) {
    createRequest({
      url: `${this.baseUrl}/?method=ticketById&id=${id}`,
      method: 'GET',
    })
      .then((data) => callback(null, data))
      .catch((err) => callback(err));
  }

  create(data, callback) {
    createRequest({
      url: `${this.baseUrl}/?method=createTicket`,
      method: 'POST',
      data,
    })
      .then((res) => callback(null, res))
      .catch((err) => callback(err));
  }

  update(id, data, callback) {
    createRequest({
      url: `${this.baseUrl}/?method=updateById&id=${id}`,
      method: 'POST',
      data,
    })
      .then((res) => callback(null, res))
      .catch((err) => callback(err));
  }

  delete(id, callback) {
    createRequest({
      url: `${this.baseUrl}/?method=deleteById&id=${id}`,
      method: 'GET',
    })
      .then((res) => callback(null, res))
      .catch((err) => callback(err));
  }
}
