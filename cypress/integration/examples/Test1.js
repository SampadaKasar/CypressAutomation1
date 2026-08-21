//describe and it comes from mocha
/// <reference types = "Cypress /">
describe("My first test suite", function () {
  it("My First test case", function () {
    cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/");
    cy.get(".search-keyword").type("ca");
    cy.wait(2000);
    //cy.get(".product:visible").should("have.length", 4); //should is the assertion type of chai library
    cy.get(".products").as("productLocator"); //Aliasing to reuse locators
    cy.get("@productLocator").find(".product").should("have.length", 4);
    cy.get("@productLocator")
      .find(".product")
      .eq(1)
      .contains("ADD TO CART")
      .click();
    cy.get("@productLocator")
      .find(".product")
      .each(($element, index, $list) => {
        //itearting over the array of web elements using each
        const vegieeName = $element.find("h4.product-name").text();
        if (vegieeName.includes("Cashews")) {
          cy.wrap($element).find("button").click();
          // Inside each(), $element is jQuery object, so wrap() is needed for Cypress actions like click()
        }
      });
    cy.get(".brand").should("have.text", "GREENKART");
    cy.get(".brand").then(function (logoelement) {
      cy.log(logoelement.text());
    });
    //const logo = cy.get(".brand");
    //.log(logo.text)
  });
});
