//describe and it comes from mocha
/// <reference types = "Cypress /">
describe("My second test suite", function () {
  it("My Second test case", function () {
    cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/");
    cy.get(".search-keyword").type("ca");
    cy.wait(2000);

    cy.get(".products").as("productLocator"); //Aliasing to reuse locators
    cy.get("@productLocator")
      .find(".product")
      .each(($element, index, $list) => {
        //itearting over the array of web elements using each
        const vegieeName = $element.find("h4.product-name").text();
        if (vegieeName.includes("Cashews")) {
          $element.find("button").click();
        }
      });
    cy.get(".brand").should("have.text", "GREENKART");
    cy.get(".brand").then(function (logoelement) {
      cy.log(logoelement.text());
    });
    cy.get(".cart-icon").click();
    cy.contains("PROCEED TO CHECKOUT").click();
    cy.contains("Place Order").click();
  });
});
