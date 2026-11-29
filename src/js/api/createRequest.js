const createRequest = async (options = {}) => {
  const { url, method = 'GET', data = null } = options;

  const fetchOptions = {
    method,
    headers: {},
  };

  if (data) {
    fetchOptions.headers['Content-Type'] = 'application/json';
    fetchOptions.body = JSON.stringify(data);
  }

  const response = await fetch(url, fetchOptions);

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
};

export default createRequest;
