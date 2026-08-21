describe("Learning checkboxes clicks", () => {
  it("Checkboxes practice test case", () => {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
    cy.get("tr td:nth-child(2)").each(($element, index, $list) => {
      if ($element.text().includes("Python")) {
        cy.get("tr td:nth-child(2)")
          .eq(index)
          .next() //this method gives the next immediate follwing sibling
          //you can traverse to sibling with next() and it only works on get method
          .then(function (price) {
            const priceText = price.text();
            expect(priceText).to.equal("25");
          });
      }
    });
    cy.get("button").then();
  });
});
