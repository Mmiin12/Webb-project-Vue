const shoppingCart = Vue.createApp({
    data() {
        return {
            total: 0,
            toggle: false,
            shopcart: [],
            products: [
                {
                    "image": "./../image/vegan.png",
                    "desc": "BLAST VEGAN",
                    "price": 10
                },
                {
                    "image": "./../image/grape.png",
                    "desc": "BLAST GRAPE",
                    "price": 15
                },
                {
                    "image": "./../image/lemon.png",
                    "desc": "BLAST LEMON",
                    "price": 20
                },
                {
                    "image": "./../image/noSuger.png",
                    "desc": "BLAST NO SUGER",
                    "price": 25
                },
                {
                    "image": "./../image/orange.png",
                    "desc": "BLAST ORANGE",
                    "price": 30
                },
                {
                    "image": "./../image/strawberry.png",
                    "desc": "BLAST STRAWBERRY",
                    "price": 35
                },
            ]
        }
    },

    methods: {
        getProduct: function(e) {
            let item = e.target.id;
            let object = undefined;

            this.products.forEach(element => {
                if(item === element.desc) {
                    object = element;
                }
            });

            let alreadyExists = false;
            this.shopcart.forEach(element => {
                if(element.desc === object.desc) {
                    alreadyExists = true;
                    element.amount++;
                }
            })

            if(!alreadyExists) {
                object.amount = 1;
                this.shopcart.push(object)
            }

            this.total = 0;
            this.shopcart.forEach(element => {
                this.total += element.price * element.amount;
            })
        },

        removeProduct: function(e) {
            let item = e.target.id;

            for(let i = 0; i < this.shopcart.length; i++) {
                if(this.shopcart[i].desc === item) {
                    this.shopcart[i].amount--;
                    if(this.shopcart[i].amount == 0) {
                        this.shopcart.splice(i, 1)
                        break;
                    }
                }
            }

            this.total = 0;
            this.shopcart.forEach(element => {
                this.total += element.price * element.amount;
            })
        },

        toggleCart: function() {
            this.toggle = !this.toggle;
        }
    }
})

shoppingCart.mount("#content")