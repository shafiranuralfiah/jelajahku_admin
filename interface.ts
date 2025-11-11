// HANYA UNTUK REFERENSI
interface ResponseFirebaseBookingHotel {
  bookingDate: number; // timestamp
  bookingDetails: {
    adultCount: number;
    childCount: number;
    roomCount: number;
    checkInDate: string; //"YYYY-MM-DD"
    checkOutDate: string; //"YYYY-MM-DD"
  };
  createdAt: number; // timestamp
  hotel: {
    image: string; //"url"
    location: string;
    name: string;
    rating: number;
  };
  room: {
    capacity: string;
    image: string; //"url"
    price: string; // "100000" (number string)
    type: string;
  };
  status: string; // "pending", "confirmed"
  totalAmount: number;
  user: {
    email: string;
    name: string;
    phone: string;
  };
}

interface ResponseFirebaseBookingTicket {
  booker: {
    email: string;
    name: string;
    phone: string;
    title: "Tuan" | "Nyonya" | "Nona";
  };
  bookingDate: number; // timestamp
  bookingDetails: {
    date: string; // "YYYY-MM-DD"
    destination: string; // ex:"Terminal Majalengka"
    origin: string; // ex:"Terminal Bandon"
  };
  createdAt: number; // timestamp
  passengers: {
    idNumber: string; //nomor ktp atau akta
    name: string;
    title: "Tuan" | "Nyonya" | "Nona";
    type:
      | "PassengerType.adult"
      | "PassengerType.child"
      | "PassengerType.infant"; // di ui buat lebih readable
  }[];
  seatNumber: string; // ex: "5D"
  status: "pending" | "confirmed";
  ticket: {
    arrival: string; // "hh:mm"
    departure: string; // "hh:mm"
    class: string; //ex: "Executive"
    destination: string; // ex:"Terminal Majalengka"
    origin: string; // ex:"Terminal Bandon"
    duration: string; //ex: "8 jam"
    name: string; // ex:"Sinar Jaya"
    price: string; // "100000" (number string)
  };
  title: "Bus" | "Pesawat" | "Kereta";
  totalAmount: number;
  userEmail: string;
}

interface ResponseFirebaseUser {
  name: string;
  email: string;
  phone?: string;
  gender?: "Male" | "Female";
  birthDate?: number; // timestamp
  createdAt: number; // timestamp
}
