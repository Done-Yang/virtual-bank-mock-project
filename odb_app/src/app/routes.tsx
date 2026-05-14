import { createBrowserRouter } from "react-router";
import { Layout } from "./components/layout";
import { Register } from "./components/register";
import { KYC } from "./components/kyc";
import { CardPage } from "./components/card-page";
import { TransferService } from "./components/transfer-service";
import { DepositService } from "./components/deposit-service";
import { LoanService } from "./components/loan-service";
import { History } from "./components/history";
import { News } from "./components/news";
import { Chat } from "./components/news-detail";
import { MyProfile } from "./components/my-profile";
import { ChangePassword } from "./components/change-password";
import { TermsOfUse } from "./components/terms-of-use";
import { PersonalInformation } from "./components/personal-information";

export const router = createBrowserRouter([
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/kyc",
    Component: KYC,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: CardPage },
      { path: "transfer", Component: TransferService },
      { path: "deposit", Component: DepositService },
      { path: "loan", Component: LoanService },
      { path: "history", Component: History },
      { path: "news", Component: News },
      { path: "news/:id", Component: Chat },
      { path: "profile", Component: MyProfile },
      { path: "profile/change-password", Component: ChangePassword },
      { path: "profile/personal-information", Component: PersonalInformation },
      { path: "terms", Component: TermsOfUse },
    ],
  },
]);
