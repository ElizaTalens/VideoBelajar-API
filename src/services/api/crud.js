import { client } from "./client";

export const crud = (resource) => ({
  list:  (params)       => client.get(`/${resource}`, { params }).then(r => r.data),
  get:   (id)           => client.get(`/${resource}/${id}`).then(r => r.data),
  create:(payload)      => client.post(`/${resource}`, payload).then(r => r.data),
  update:(id, payload)  => client.put(`/${resource}/${id}`, payload).then(r => r.data), // atau patch
  remove:(id)           => client.delete(`/${resource}/${id}`).then(r => r.data),
});

// Contoh instance khusus:
export const ordersApi = crud("orders");
