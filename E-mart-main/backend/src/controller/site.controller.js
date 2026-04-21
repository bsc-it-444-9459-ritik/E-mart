import { Order } from "../model/order.model.js";
import { Product } from "../model/product.model.js";
import { ContactMessage, ReportTicket } from "../model/site.model.js";
import { User } from "../model/user.model.js";

const reportCategories = [
  "Order issue",
  "Payment issue",
  "Product quality",
  "Delivery delay",
  "Account support",
  "Technical bug",
];

const reportPriorities = ["low", "medium", "high", "urgent"];

export const getSiteContentController = async (req, res) => {
  try {
    const [users, products, orders, contacts, reports, recentReports, statusSummaryRaw] =
      await Promise.all([
        User.countDocuments(),
        Product.countDocuments(),
        Order.countDocuments(),
        ContactMessage.countDocuments(),
        ReportTicket.countDocuments(),
        ReportTicket.find({})
          .sort({ createdAt: -1 })
          .limit(5)
          .select("name issueType priority status orderId createdAt"),
        ReportTicket.aggregate([
          {
            $group: {
              _id: "$status",
              count: { $sum: 1 },
            },
          },
        ]),
      ]);

    const reportSummary = {
      open: 0,
      "in-review": 0,
      resolved: 0,
    };

    statusSummaryRaw.forEach((item) => {
      if (item?._id) {
        reportSummary[item._id] = item.count;
      }
    });

    return res.status(200).json({
      about: {
        headline: "Built to make everyday shopping easier, faster and more reliable.",
        description:
          "E-Mart combines curated products, smooth checkout and responsive support so customers can shop with confidence.",
        highlights: [
          "Carefully selected products across multiple categories",
          "Simple cart, checkout and purchase tracking flow",
          "Support team focused on quick issue resolution",
        ],
        stats: [
          { label: "Registered users", value: users },
          { label: "Products listed", value: products },
          { label: "Orders processed", value: orders },
          { label: "Support requests handled", value: contacts + reports },
        ],
      },
      contact: {
        email: "support@emart.com",
        phone: "+91 98765 43210",
        address: "E-Mart Service Center, Kolkata, India",
        supportHours: "Mon - Sat, 9:00 AM to 7:00 PM",
        quickHelp: [
          "Order updates and cancellation help",
          "Payment and refund assistance",
          "Product availability and replacement support",
        ],
      },
      report: {
        categories: reportCategories,
        priorities: reportPriorities,
        totalReports: reports,
        reportSummary,
        recentReports,
      },
    });
  } catch (error) {
    console.log("error from getSiteContentController", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const createContactMessageController = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: "Please provide all contact details" });
    }

    await ContactMessage.create({ name, email, subject, message });

    return res.status(201).json({
      message: "Your message has been sent. Our team will contact you soon.",
    });
  } catch (error) {
    console.log("error from createContactMessageController", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const createReportTicketController = async (req, res) => {
  try {
    const { name, email, issueType, priority, orderId, description } = req.body;

    if (!name || !email || !issueType || !priority || !description) {
      return res.status(400).json({ message: "Please provide all report details" });
    }

    await ReportTicket.create({
      name,
      email,
      issueType,
      priority,
      orderId,
      description,
    });

    return res.status(201).json({
      message: "Your report has been submitted successfully.",
    });
  } catch (error) {
    console.log("error from createReportTicketController", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
