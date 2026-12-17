export type FormErrors = {
  namaBarang?: string;
  kategori?: string;
  jumlah?: string;
  tersedia?: string;
};

export type ActionState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: FormErrors;
};

export const initialActionState: ActionState = {
  status: "idle",
  message: "",
};
