import HomePage from "../../support/pageObjects/HomePage";
describe("login page test case scenario", () => {
  before(function () {
    cy.fixture("example").then(function (data) {
      this.data = data;
      this.homepage = new HomePage();
    });
  });
  it("checout order test case", function () {
    //can't use arrow function if we are using this keyword
    Cypress.config("defaultCommandTimeout", 10000); //cypress deafult timeout is 4000 ms
    const productName = this.data.productName;
    // cy.log(this.data.password);   -- for printing anything in logs
    // Cypress.env(url)
    this.homepage.goTo(Cypress.env("url") + "/loginpagePractise/");
    const productpage = this.homepage.login(
      this.data.username,
      this.data.password,
    );

    productpage.pageValidation();
    productpage.getCardCount().should("have.length", 4); //avoid assertions in pageobject files, they should be the part of our test
    // cy.pause()  = for debugging purpose we can use this
    productpage.selectProduct(productName);
    productpage.selectFirstProduct();
    const cartpage = productpage.goToCart();
    cartpage.sumOfProducts().then(function (total) {
      expect(total).to.be.lessThan(200000);
    });
    const confirmationPage = cartpage.confirm_checkout();
    confirmationPage.confirm_Address_Details();
    confirmationPage.confirm_Success_Alert().should("contain", "Success");
  });
});
//PS C:\Users\Admin\CypressAutomation> npx cypress run --spec cypress\integration\examples\loginPageFramework.js --headed --browser chrome --env url=""https://rahulshettyacademy.com"
//we can run thrigh terminam as well. And whatever url we are providng here that will be the url used for running the test. It will override the url written in config file.
//This is used when we have to run on difrrent envs like qa prod uat everytime no need to save the project and commit code etc we can run it through terminal as well
