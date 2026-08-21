describe("MouseHover Concepts", () => {
  it("MouseHover Test Case", () => {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
    // cy.get("#mousehover").invoke("show");
    // cy.get("div.mouse-hover-content").invoke("show");
    cy.contains("Top").click({ force: true }); //way to handle invisible elements in cypress
    cy.url().should("include", "top");
  });
});
//Mouse hover events are not supported in cypress . Alternatively we can use jquery or force:true click
