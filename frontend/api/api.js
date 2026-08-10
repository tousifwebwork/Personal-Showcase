const DEV_API = import.meta.env.VITE_DEV_API;
const PROD_API = import.meta.env.VITE_PROD_API;

const API = import.meta.env.DEV ? DEV_API : PROD_API;

export default API;