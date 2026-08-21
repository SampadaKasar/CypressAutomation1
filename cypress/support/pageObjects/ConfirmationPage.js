class ConfirmationPage {
  confirm_Address_Details() {
    // cy.get("#country").type("India");
    // cy.get(".suggestions ul li a").click();
    // cy.get(".btn-success").click();
    cy.confirmAddressDetails(); // this is in command.js custom command when we have reusable code we can write such custom commands
  }

  confirm_Success_Alert() {
    return cy.get(".alert-success");
  }
}
export default ConfirmationPage;
