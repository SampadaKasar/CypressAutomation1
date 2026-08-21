describe("Prop method understanding", () => {
  it("prop method child windiw handling test case", () => {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
    cy.get("#opentab").then(function (element) {
      const url = element.prop("href");
      cy.visit(url);
      cy.origin(url, () => {
        cy.get("div.sub-menu-bar a[href *= 'about]").click();
      });
    });
  });
});
