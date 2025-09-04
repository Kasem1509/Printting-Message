// Creating App that the user can print his input underneath the button...

Vue.createApp({
  data() {
    return {
      message: "Hello to My website",
      text: "In this website i will print your message after the button underneath.",
      prints: [],
      enterdedMessage: "",
    };
  },
  methods: {
    printMessage() {
      this.prints.push(this.enterdedMessage);
      this.enterdedMessage = "";
    },
  },
}).mount("#app");

