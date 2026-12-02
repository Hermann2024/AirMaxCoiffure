export type AppointmentStatus = "pending" | "confirmed" | "cancelled" | "done";

export type Appointment = {
  id: string;
  serviceId: string;
  serviceName: string;
  duration: number;
  price: number;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  clientName: string;
  clientPhone: string;
  note?: string;
  status: AppointmentStatus;
  createdAt: string;
};

export type CreateAppointmentInput = {
  serviceId: string;
  date: string;
  time: string;
  clientName: string;
  clientPhone: string;
  note?: string;
};
