export interface Request {
  id: string;
  serviceId: string;
  serviceTitle: string;
  userId: string;
  quantity: number;
  documentDetails: string;
  deliveryAddress: string;
  notes: string;
  totalPrice: number;
  status: "pending" | "in-progress" | "ready" | "completed" | "cancelled";
  createdAt: string;
  estimatedDelivery?: string;
}

export const createRequest = (
  serviceId: string,
  serviceTitle: string,
  userId: string,
  quantity: number,
  documentDetails: string,
  deliveryAddress: string,
  notes: string,
  totalPrice: number,
  estimatedDays: string
): Request => {
  const requests = getAllRequests();
  const requestId = `REQ${String(requests.length + 1001).padStart(4, "0")}`;
  
  // Calculate estimated delivery date
  const daysRange = estimatedDays.match(/\d+/g);
  const maxDays = daysRange ? parseInt(daysRange[daysRange.length - 1]) : 7;
  const estimatedDate = new Date();
  estimatedDate.setDate(estimatedDate.getDate() + maxDays);
  
  const newRequest: Request = {
    id: requestId,
    serviceId,
    serviceTitle,
    userId,
    quantity,
    documentDetails,
    deliveryAddress,
    notes,
    totalPrice,
    status: "pending",
    createdAt: new Date().toISOString(),
    estimatedDelivery: estimatedDate.toISOString().split('T')[0],
  };

  requests.push(newRequest);
  localStorage.setItem("requests", JSON.stringify(requests));

  return newRequest;
};

export const getUserRequests = (userId: string): Request[] => {
  const requests = getAllRequests();
  return requests.filter((request) => request.userId === userId);
};

export const getRequestById = (id: string): Request | undefined => {
  const requests = getAllRequests();
  return requests.find((request) => request.id === id);
};

export const updateRequestStatus = (
  id: string,
  status: Request["status"]
): boolean => {
  const requests = getAllRequests();
  const requestIndex = requests.findIndex((request) => request.id === id);

  if (requestIndex === -1) return false;

  requests[requestIndex].status = status;
  localStorage.setItem("requests", JSON.stringify(requests));

  return true;
};

export const cancelRequest = (id: string): boolean => {
  return updateRequestStatus(id, "cancelled");
};

const getAllRequests = (): Request[] => {
  const requestsStr = localStorage.getItem("requests");
  return requestsStr ? JSON.parse(requestsStr) : [];
};

export const getRequestStats = (userId: string) => {
  const userRequests = getUserRequests(userId);
  
  return {
    total: userRequests.length,
    pending: userRequests.filter(r => r.status === "pending").length,
    inProgress: userRequests.filter(r => r.status === "in-progress").length,
    ready: userRequests.filter(r => r.status === "ready").length,
    completed: userRequests.filter(r => r.status === "completed").length,
    cancelled: userRequests.filter(r => r.status === "cancelled").length,
  };
};
