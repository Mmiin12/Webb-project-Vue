// Vissar eller gömmer navigeringen valen efter click
const app = Vue.createApp({
    data() {
        return {
            navOpen: true,
            navHeight: 0
        }
    },
    mounted() {
        window.addEventListener("resize", this.toggle)
    },
    methods: {
        toggle(e) {
            if(e.type == "resize" && window.innerWidth > 768) {
                this.navHeight = 0;
            }

            if(window.innerWidth <= 768 && e.type == "click") {
                this.navOpen = !this.navOpen;
                this.navHeight = this.navOpen ? 0 : -176;
            }
        }
    }
})

app.mount("nav")