import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";

const formatAmount = (value) => {
  return `Rs. ${Number(value || 0).toLocaleString("en-IN")}`;
};

const styles = StyleSheet.create({
  page: {
    padding: 24,
    fontSize: 10,
    color: "#334155",
    backgroundColor: "#ffffff",
  },

  invoiceBox: {
    border: "1px solid #ead6cb",
    borderRadius: 8,
    overflow: "hidden",
  },

  header: {
    padding: 14,
    backgroundColor: "#fff4ec",
    borderBottom: "1px solid #ead6cb",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    width: 80,
    height: 80,
    objectFit: "contain",
  },

  companyInfo: {
    textAlign: "right",
  },

  companyName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#97002f",
    textTransform: "uppercase",
  },

  companyText: {
    marginTop: 5,
    fontSize: 9,
    color: "#475569",
  },

  invoiceTitle: {
    padding: 10,
    backgroundColor: "#fffaf7",
    borderBottom: "1px solid #ead6cb",
    textAlign: "center",
  },

  invoiceTitleText: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#97002f",
    textTransform: "uppercase",
  },

  twoColumn: {
    flexDirection: "row",
    borderBottom: "1px solid #ead6cb",
  },

  column: {
    width: "50%",
    padding: 12,
  },

  columnBorder: {
    borderRight: "1px solid #ead6cb",
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#97002f",
    textTransform: "uppercase",
    marginBottom: 8,
  },

  textLine: {
    marginBottom: 6,
  },

  label: {
    fontWeight: "bold",
    color: "#111827",
  },

  table: {
    width: "100%",
  },

  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#fff4ec",
    borderBottom: "1px solid #ead6cb",
  },

  tableRow: {
    flexDirection: "row",
    borderBottom: "1px solid #ead6cb",
  },

  th: {
    padding: 7,
    fontSize: 8,
    fontWeight: "bold",
    color: "#97002f",
    borderRight: "1px solid #ead6cb",
    textAlign: "center",
  },

  td: {
    padding: 7,
    fontSize: 8,
    borderRight: "1px solid #ead6cb",
    textAlign: "center",
  },

  noBorder: {
    borderRight: 0,
  },

  bottomSection: {
    flexDirection: "row",
  },

  notesBox: {
    width: "50%",
    padding: 12,
  },

  summaryBox: {
    width: "50%",
    borderLeft: "1px solid #ead6cb",
  },

  summaryRow: {
    flexDirection: "row",
    borderBottom: "1px solid #ead6cb",
  },

  summaryLabel: {
    width: "50%",
    padding: 8,
    borderRight: "1px solid #ead6cb",
    fontWeight: "bold",
  },

  summaryValue: {
    width: "50%",
    padding: 8,
    textAlign: "right",
    fontWeight: "bold",
  },

  maroonText: {
    color: "#97002f",
  },

  greenText: {
    color: "#15803d",
  },

  redText: {
    color: "#dc2626",
  },
});

export const InvoicePdf = ({ invoiceData }) => {
    console.log(invoiceData, "vvvvvvvvvvvvvvvvvvvvvvv");
    
  const rentPrice = Number(invoiceData?.rentPrice || 0);
  const deposit = Number(invoiceData?.deposit || 0);
  const discount = Number(invoiceData?.discountValue || 0);
  const advanceAmount = Number(invoiceData?.advanceAmount || 0);
  const deliveryAmount = Number(invoiceData?.deliveryAmount || 0);

  const outfitTotal = rentPrice + deposit;
  const totalBillAmount = rentPrice + deposit - discount;
  const totalPaidAmount = advanceAmount + deliveryAmount;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.invoiceBox}>
          {/* Header */}
          <View style={styles.header}>
            <Image src="/logo.png" style={styles.logo} />

            <View style={styles.companyInfo}>
              <Text style={styles.companyName}>Shrijal Boutique</Text>
              <Text style={styles.companyText}>
                6352535575 | shrijalboutique@gmail.com
              </Text>
              <Text style={styles.companyText}>Rajkot, Gujarat, India</Text>
            </View>
          </View>

          {/* Invoice Title */}
          <View style={styles.invoiceTitle}>
            <Text style={styles.invoiceTitleText}>Rental Invoice</Text>
          </View>

          {/* Invoice Info */}
          <View style={styles.twoColumn}>
            <View style={[styles.column, styles.columnBorder]}>
              <Text style={styles.textLine}>
                <Text style={styles.label}>Invoice No : </Text>
                {invoiceData?.invoiceNo || "-"}
              </Text>

              <Text style={styles.textLine}>
                <Text style={styles.label}>Invoice Date : </Text>
                {invoiceData?.invoiceDate || invoiceData?.deliveredAt || "-"}
              </Text>
            </View>

            <View style={styles.column}>
              <Text style={styles.textLine}>
                <Text style={styles.label}>Payment Method : </Text>
                {invoiceData?.deliveryPaymentMode ||
                  invoiceData?.advancePaymentMode ||
                  "-"}
              </Text>

              <Text style={styles.textLine}>
                <Text style={styles.label}>Reference No : </Text>
                {invoiceData?.referenceId || "-"}
              </Text>
            </View>
          </View>

          {/* Customer Details */}
          <View style={styles.twoColumn}>
            <View style={[styles.column, styles.columnBorder]}>
              <Text style={styles.sectionTitle}>Billed To</Text>

              <Text style={styles.textLine}>
                <Text style={styles.label}>Name : </Text>
                {invoiceData?.customerName || "-"}
              </Text>

              <Text style={styles.textLine}>
                <Text style={styles.label}>Mobile : </Text>
                {invoiceData?.mobile || "-"}
              </Text>

              <Text style={styles.textLine}>
                <Text style={styles.label}>Address : </Text>
                {invoiceData?.address || "-"}
              </Text>
            </View>

            <View style={styles.column}>
              <Text style={styles.sectionTitle}>Rental Details</Text>

              <Text style={styles.textLine}>
                <Text style={styles.label}>Outfit : </Text>
                {invoiceData?.outfitName || "-"}
              </Text>

              <Text style={styles.textLine}>
                <Text style={styles.label}>Outfit Code : </Text>
                {invoiceData?.outfitCode || "-"}
              </Text>
            </View>
          </View>

          {/* Table */}
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={[styles.th, { width: "8%" }]}>SR</Text>
              <Text style={[styles.th, { width: "18%" }]}>Outfit</Text>
              <Text style={[styles.th, { width: "21%" }]}>Given Date & Time</Text>
              <Text style={[styles.th, { width: "21%" }]}>Return Date & Time</Text>
              <Text style={[styles.th, { width: "10%" }]}>Rent</Text>
              <Text style={[styles.th, { width: "11%" }]}>Deposit</Text>
              <Text style={[styles.th, styles.noBorder, { width: "11%" }]}>
                Total
              </Text>
            </View>

            <View style={styles.tableRow}>
              <Text style={[styles.td, { width: "8%" }]}>1</Text>

              <View style={{ width: "18%", borderRight: "1px solid #ead6cb" }}>
                <Text style={{ paddingTop: 7, fontSize: 8, textAlign: "center" }}>
                  {invoiceData?.outfitName || "-"}
                </Text>
                <Text style={{ paddingBottom: 7, fontSize: 8, textAlign: "center" }}>
                  Code: {invoiceData?.outfitCode || "-"}
                </Text>
              </View>

              <Text style={[styles.td, { width: "21%" }]}>
                {invoiceData?.givenDate || "-"} {"\n"}
                {invoiceData?.givenTime || "-"}
              </Text>

              <Text style={[styles.td, { width: "21%" }]}>
                {invoiceData?.returnDate || "-"} {"\n"}
                {invoiceData?.returnTime || "-"}
              </Text>

              <Text style={[styles.td, { width: "10%" }]}>
                {formatAmount(rentPrice)}
              </Text>

              <Text style={[styles.td, { width: "11%" }]}>
                {formatAmount(deposit)}
              </Text>

              <Text style={[styles.td, styles.noBorder, { width: "11%" }]}>
                {formatAmount(outfitTotal)}
              </Text>
            </View>
          </View>

          {/* Bottom Summary */}
          <View style={styles.bottomSection}>
            <View style={styles.notesBox}>
              <Text style={styles.sectionTitle}>Notes:</Text>

              <Text style={styles.textLine}>
                Thank you for choosing Shrijal Boutique.
              </Text>

              <Text style={styles.textLine}>
                Security deposit will be refunded after the outfit is returned in
                good condition.
              </Text>
            </View>

            <View style={styles.summaryBox}>
              <SummaryRow label="Rent Price" value={formatAmount(rentPrice)} />

              <SummaryRow
                label="Security Deposit"
                value={formatAmount(deposit)}
              />

              <SummaryRow
                label="Discount"
                value={`- ${formatAmount(discount)}`}
                valueStyle={styles.redText}
              />

              <SummaryRow
                label="Total Bill Amount"
                value={formatAmount(totalBillAmount)}
                labelStyle={styles.maroonText}
                valueStyle={styles.maroonText}
              />

              <SummaryRow
                label="Advance Paid"
                value={formatAmount(advanceAmount)}
                valueStyle={styles.greenText}
              />

              <SummaryRow
                label="Delivery Paid"
                value={formatAmount(deliveryAmount)}
                valueStyle={styles.greenText}
              />

              <SummaryRow
                label="Total Customer Paid"
                value={formatAmount(totalPaidAmount)}
                labelStyle={styles.maroonText}
                valueStyle={styles.greenText}
              />
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};

const SummaryRow = ({ label, value, labelStyle = {}, valueStyle = {} }) => {
  return (
    <View style={styles.summaryRow}>
      <Text style={[styles.summaryLabel, labelStyle]}>{label}</Text>
      <Text style={[styles.summaryValue, valueStyle]}>{value}</Text>
    </View>
  );
};