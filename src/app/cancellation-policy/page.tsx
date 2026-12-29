import Link from "next/link";
import { LegalPage, Review } from "@/components/legal/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cancellation Policy — Payments, Changes and Refunds",
  description:
    "Khejri Journeys cancellation policy: payment schedule, changes to dates and travellers, and refunds by notice period for tours in India.",
  path: "/cancellation-policy",
});

/*
 * Terms provided by the client for launch (adapted from an industry reference
 * and rewritten in our own words). Items wrapped in <Review> still need the
 * owner's confirmation. Set NEXT_PUBLIC_LEGAL_APPROVED=true once signed off.
 */

const refunds = [
  ["50 days or more before arrival", "100% of the deposit paid towards the tour cost"],
  ["49 to 30 days before arrival", "50% of the deposit paid towards the tour cost"],
  ["29 to 20 days before arrival", "25% of the deposit paid towards the tour cost"],
  ["19 days or less before arrival", "No refund"],
];

export default function CancellationPolicyPage() {
  return (
    <LegalPage
      title="Cancellation Policy"
      path="/cancellation-policy"
      intro="How payments, changes and cancellations work for journeys booked with Khejri Journeys. Your quotation and booking confirmation set out the final terms for your trip."
    >
      <h2>Before you book</h2>
      <p>Enquiries, itinerary suggestions and quotations are free, and there is no obligation until you confirm your booking.</p>

      <h2>Payment schedule</h2>
      <ul>
        <li>
          <strong>To confirm your booking:</strong> a deposit of 25% of the tour cost. Any flights or train tickets we book for you are payable in full
          at this stage.
        </li>
        <li>
          <strong>Once your booking reference is issued:</strong> a further 25% of the tour cost.
        </li>
        <li>
          <strong>30 days before arrival:</strong> the remaining 50%.
        </li>
        <li>
          <strong>Christmas and New Year (20 December – 5 January):</strong> journeys that include these dates are payable in full in advance, as hotels
          require full payment for the festive period.
        </li>
      </ul>

      <h2>Changes to your booking</h2>
      <h3>Changing details</h3>
      <p>
        We will always try to help, but changes after confirmation can be difficult to arrange with hotels and suppliers. Changes can usually be made
        until your booking is reconfirmed, at least 30 days before arrival, and may carry an administration fee. Changes requested after that are
        treated as a cancellation of the original booking. <Review>[Confirm the administration fee.]</Review>
      </p>
      <h3>Changing your travel dates</h3>
      <p>
        You may move your journey to new dates up to 90 days after your original arrival date. Prices may change if hotel or supplier rates differ on the
        new dates. A move beyond 90 days is treated as a cancellation, and the deposit is not refundable.
      </p>
      <h3>Fewer travellers</h3>
      <p>
        If the number of travellers goes down, the cost per person may rise in line with our tariff (for example, a car or guide shared by fewer
        people). Deposits paid for travellers who no longer travel cannot be transferred or adjusted.
      </p>

      <h2>Cancelling your journey</h2>
      <p>
        Cancellations must be sent to us in writing, by email or WhatsApp. The date we receive your message is the date used to calculate any
        refund:
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Notice before arrival</th>
            <th scope="col">Refund</th>
          </tr>
        </thead>
        <tbody>
          {refunds.map(([when, what]) => (
            <tr key={when}>
              <td>{when}</td>
              <td>{what}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Non-refundable items</h2>
      <p>
        Flight and train tickets, and safari permits (including Ranthambore National Park), are non-refundable once booked. Some hotels and special
        events have their own stricter conditions — if so, we will tell you before you confirm.
      </p>

      <h2>If we need to make changes</h2>
      <p>
        Occasionally part of a journey has to change because of circumstances beyond our control, such as weather, strikes or closures. If so, we will
        offer the best available alternative. <Review>[Confirm options and refunds in this case.]</Review>
      </p>

      <h2>Refunds</h2>
      <p>
        Refunds are made to the original payment method. Bank and currency-conversion charges are not refundable.{" "}
        <Review>[Confirm processing time.]</Review>
      </p>

      <h2>Travel insurance</h2>
      <p>We strongly recommend travel insurance that covers cancellation from the moment you confirm your booking.</p>

      <h2>Jurisdiction</h2>
      <p>
        Any dispute is subject to the jurisdiction of the courts of Jaipur, Rajasthan. <Review>[Confirm with your legal adviser.]</Review>
      </p>

      <p>
        Questions? <Link href="/contact">Contact us</Link>. See also our <Link href="/terms-and-conditions">Terms and Conditions</Link>.
      </p>
    </LegalPage>
  );
}
