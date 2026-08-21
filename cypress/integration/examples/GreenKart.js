describe("GreenKart Test Suite", () => {
  it("GreenKart Test case", () => {
    cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/");
    cy.get(".search-keyword").type("ca");
    cy.get(".product").each(($element, index, $list) => {
      const text = $element.find("h4.product-name").text();

      if (text.includes("Carrot")) {
        cy.wrap($element).find("button").click();
      }
    });
  });
});
