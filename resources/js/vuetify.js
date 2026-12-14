// Importing Vuetify's styles
import "vuetify/styles";

// Importing components and directives
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";

// Importing Vuetify framework for Vue 3
import { createVuetify } from "vuetify";

// Make sure to include Material Design Icons (mdi) support
import "@mdi/font/css/materialdesignicons.css";

export default createVuetify({
    components,
    directives,
    theme: {
        defaultTheme: "light",
    },
    icons: {
        defaultSet: "mdi",
    },
});