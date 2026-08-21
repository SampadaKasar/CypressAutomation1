describe("GreenKart Test Suite", () => {
  it("GreenKart Test case", () => {
    cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/");
    cy.get(".search-keyword").type("ca");
    (cy.get(".products").each($element, index, $list),
      () => {
        if ($element.text() == "Carrot - 1 Kg") {
          cy.get(".button").click();
        }
      });
  });
});
