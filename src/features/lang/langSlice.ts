import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Lang } from "@/i18n/translations";

interface LangState {
  lang: Lang;
}

const initialState: LangState = {
  lang: localStorage.getItem("lang") === "az" ? "az" : "en",
};

const langSlice = createSlice({
  name: "lang",
  initialState,
  reducers: {
    setLang: (state, action: PayloadAction<Lang>) => {
      state.lang = action.payload;
      localStorage.setItem("lang", action.payload);
    },
  },
});

export const { setLang } = langSlice.actions;
export default langSlice.reducer;
