import { createApp } from 'vue'
// import App from './App.vue'

const App = {
    data() {
        return {
            counter: 0
        }
    }
}

const app = createApp(App);
app.mount('#app');
