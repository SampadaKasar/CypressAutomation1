describe("Learning checkboxes clicks", function () {
  it("Checkboxes practice test case", function () {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
    //cypress auto accpets alerts and popups
    //Cypress have capability of browser events.
    //window:alert is the event which will get fired on alert open
    cy.get("[value='Alert']").click();
    cy.get("#confirmbtn").click();
    //cy.on() ths method helps to trigger any event
    cy.on("window:alert", (str) => {
      //mocha
      expect(str).to.equal(
        "Hello , share this practice page and share your knowledge",
      );
    });
    cy.on("window:confirm", (str) => {
      expect(str).to.equal("Hello , Are you sure you want to confirm?");
    });
  });
});
