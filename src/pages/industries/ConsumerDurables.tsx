import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "consumer-durables-research",
  title: "Consumer Durables Market Research",
  serviceTitle: "Consumer Durables Market Research Services in India",
  tagline: "Understand What Customers Look for in Durable Products.",
  image: "consumer.png",
  supportingImages: ["shopper.png", "conversation.png"],
  intro: [
    "Consumer durables are products that people use over a long period, such as refrigerators, washing machines, televisions, air conditioners, kitchen appliances and other electronic goods.",
    "Consumer durables market research helps businesses understand buyer choices and product performance through specialized [in-home usage testing IHUT](/ihut).",
  ],
  sections: [
    {
      title: "Why Is Consumer Durables Research Important?",
      items: [
        "Buying a refrigerator, television or washing machine is usually a considered decision. Customers compare brands, features, prices and product performance before making a choice. Their experience with installation and after-sales service can also affect their opinion of a brand.",
        "Research helps businesses:",
        "Understand customer needs and buying habits.",
        "Identify popular brands and purchase preferences.",
        "Find out which product features matter most.",
        "Understand price expectations and value for money.",
        "Study the role of dealers and retailers in purchase decisions.",
        "Identify customer concerns about product quality and performance.",
        "Understand satisfaction with installation, warranty and after-sales service.",
        "Identify reasons behind brand preference and replacement decisions.",
      ],
    },
    {
      title: "How NexGen Conducts Consumer Durables Research",
      items: [
        "NexGen conducts market research to understand the needs and opinions of consumers in the electrical and electronics sector. The research approach depends on the product, target audience and study objectives.",
        "We use different research methods, including:",
        "Consumer Surveys: To understand product awareness, usage, brand preference and purchase behaviour.",
        "In-Depth Interviews: To explore customer expectations and assess long-term [brand equity research](/brand-research).",
        "Focus Group Discussions: To understand opinions about brands, product features, designs and pricing.",
        "Product Testing: Consumer feedback on usability, aesthetics, and multi-feature [concept testing services](/product-and-innovation-research).",
        "Retail and Dealer Research: To understand retailer influence, customer queries and buying patterns.",
        "Secondary Research: To study available market information, industry trends and competitor activity.",
        "Our team defines the research objectives, identifies the right respondents, collects information and analyses the findings. NexGen also follows its FactCheck quality process, which includes interviewer training, field pilots and data validation.",
      ],
    },
    {
      title: "Key Research Areas",
      items: [
        "Category ownership and replacement cycles",
        "Brand awareness and purchase consideration",
        "Product features and testing",
        "Price, financing and value perceptions",
        "Dealer and retail influence",
        "Installation, warranty and service experience",
        "Customer satisfaction and brand loyalty",
      ],
    },
    {
      title: "Who We Work With",
      items: [
        "Home appliance manufacturers",
        "Electrical and electronics companies",
        "Television and consumer electronics brands",
        "Kitchen equipment manufacturers",
        "Consumer technology companies",
        "Durable goods retailers",
        "Dealer and service networks",
      ],
    },
    {
      title: "Need Consumer Durables Market Research?",
      items: [
        "Talk to NexGen about your research requirements. We can help you understand consumer preferences, product expectations and buying behaviour in the consumer durables market.",
      ],
    },
  ],
};

export default function ConsumerDurablesPage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Industry expertise"
      basePath="/industries"
    />
  );
}
