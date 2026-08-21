import ProductPage from "../../support/pageObjects/ProductPage";

class HomePage {
  goTo(url) {
    cy.visit(url);
  }
  login(username, password) {
    cy.get("#username").type(username);
    cy.get("#password").type(password);
    cy.get("input[value=admin]").click();
    cy.get("#terms").click();
    cy.contains("Sign In").click();
    const productpage = new ProductPage();
    return productpage;
  }
}
export default HomePage;
