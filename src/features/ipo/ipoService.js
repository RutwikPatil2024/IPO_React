// ipoService.js
// This file is responsible for fetching IPO data from the API.

const BASE_URL = '/data/ipos.json';

export async function fetchAllIpos() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error('Failed to fetch IPO list: ' + response.status);
  }

  const json = await response.json();
  return json.data;
}

export async function fetchIpoById(id) {
  const all = await fetchAllIpos();
  const found = all.find((ipo) => ipo.id === id);

  if (!found) {
    throw new Error('IPO with id ' + id + ' not found');
  }

  return found;
}
