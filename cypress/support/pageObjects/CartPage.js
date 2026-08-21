import ConfirmationPage from "../../support/pageObjects/ConfirmationPage";

class CartPage {
  confirm_checkout() {
    cy.contains("button", "Checkout").click();
    const confirmationpage = new ConfirmationPage();
    return confirmationpage;
  }

  sumOfProducts() {
    let total = 0;
    return cy
      .get("tr td:nth-child(4) strong")
      .each(($element) => {
        //₹. 65000 so to split it from rupee symbol below code is there
        const amount = Number($element.text().split(" ")[1].trim());
        total = total + amount;
      })
      .then(function () {
        return total;
      });
  }
}
export default CartPage;
