/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          amber: "#FFBD3A", 
          red: "#F64920",   
          cream: "#FFF7EA", 
          border: "#E9E4D9" 
        }
      },
      boxShadow: {
        card: "0 1px 0 rgba(0,0,0,0.04)"
      },
      borderRadius: {
        xl2: "14px"
      }
    }
  },
  plugins: [],
};
