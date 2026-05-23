import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";
import NotoSans from "./fonts/NotoSans-VariableFont_wdth,wght.ttf";

Font.register({
  family: "NotoSans",
  src: NotoSans,
});

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  page: {
    padding: 22,
    fontSize: 10,
    fontFamily: "NotoSans",
    backgroundColor: "#ffffff",
  },

  container: {
    borderWidth: 1.5,
    borderColor: "#000",
    borderStyle: "solid",
    padding: 12,
  },

  /* ===== HEADER ===== */
  header: {
    textAlign: "center",
    marginBottom: 6,
  },

  societyName: {
    fontSize: 13,
    fontWeight: "bold",
  },

  societyAddress: {
    fontSize: 9,
    marginTop: 2,
  },

  regNo: {
    fontSize: 8.5,
    marginTop: 2,
  },

  /* ===== INFO BOX ===== */
  infoBox: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#000",
    marginTop: 6,
  },

  infoLeft: {
    width: "60%",
    padding: 6,
    borderRightWidth: 1,
    borderColor: "#000",
    lineHeight: 1.4,
  },

  infoRight: {
    width: "40%",
    padding: 6,
    lineHeight: 1.4,
  },

  label: {
    fontWeight: "bold",
  },

  /* ===== TABLE ===== */
  tableHeader: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#000",
    marginTop: 8,
    backgroundColor: "#efefef",
    paddingVertical: 4,
    fontWeight: "bold",
  },

  tableRow: {
    flexDirection: "row",
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#000",
    paddingVertical: 4,
  },

  colSr: {
    width: "12%",
    textAlign: "center",
    borderRightWidth: 1,
    borderColor: "#000",
  },

  colPart: {
    width: "58%",
    paddingLeft: 4,
    borderRightWidth: 1,
    borderColor: "#000",
  },

  colAmt: {
    width: "30%",
    textAlign: "right",
    paddingRight: 6,
  },

  /* ===== TOTALS ===== */
  // totalsWrapper: {
  //   borderWidth: 1,
  //   borderTopWidth: 0,
  //   borderColor: "#000",
  //   paddingHorizontal: 6,
  //   paddingVertical: 4,
  // },

  // totalRow: {
  //   flexDirection: "row",
  //   justifyContent: "space-between",
  //   marginVertical: 2,
  // },

  // grandTotalRow: {
  //   flexDirection: "row",
  //   justifyContent: "space-between",
  //   marginTop: 4,
  //   paddingTop: 4,
  //   borderTopWidth: 1,
  //   borderColor: "#000",
  // },

  // grandTotal: {
  //   fontWeight: "bold",
  //   fontSize: 11,
  // },

  totalsTable: {
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: "#000",
  },

  totalsRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#000",
    minHeight: 20,
    alignItems: "center",
  },

  totalsLeft: {
    width: "70%",
    paddingLeft: 6,
  },

  totalsRight: {
    width: "30%",
    borderLeftWidth: 1,
    borderColor: "#000",
    textAlign: "right",
    paddingRight: 6,
  },

  grandRow: {
    flexDirection: "row",
    borderTopWidth: 1.5,
    borderColor: "#000",
    minHeight: 22,
    alignItems: "center",
  },

  grandText: {
    fontWeight: "bold",
    fontSize: 11,
  },

  /* ===== WORDS ===== */
  wordsBox: {
    borderWidth: 1,
    borderColor: "#000",
    padding: 6,
    marginTop: 6,
    fontSize: 9.5,
  },

  /* ===== INSTRUCTIONS ===== */
  instructionBox: {
    borderWidth: 1,
    borderColor: "#000",
    padding: 6,
    marginTop: 6,
  },

  instructionText: {
    fontSize: 8.8,
    marginBottom: 2,
  },

  forSociety: {
    marginTop: 6,
    textAlign: "center",
    fontSize: 9,
    fontWeight: "bold",
  },

  /* ===== FOOTER ===== */
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 22,
    fontSize: 9,
  },
  paidStamp: {
  position: "absolute",
  top: 18,
  right: 20,
  fontSize: 28,
  color: "#16a34a",
  fontWeight: "bold",
  transform: "rotate(-20deg)",
  opacity: 0.6,
},
});

/* ================= HELPERS ================= */

const formatDate = (date) => {
  if (!date) return "-";
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const numberToWords = (num) => {
  if (num === null || num === undefined) return "Zero Only";

  num = Math.floor(Number(num));

  if (num === 0) return "Zero Only";

  const ones = [
    "",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
    "Twelve",
    "Thirteen",
    "Fourteen",
    "Fifteen",
    "Sixteen",
    "Seventeen",
    "Eighteen",
    "Nineteen",
  ];

  const tens = [
    "",
    "",
    "Twenty",
    "Thirty",
    "Forty",
    "Fifty",
    "Sixty",
    "Seventy",
    "Eighty",
    "Ninety",
  ];

  const convertBelowThousand = (n) => {
    let str = "";

    if (n > 99) {
      str += ones[Math.floor(n / 100)] + " Hundred ";
      n = n % 100;
    }

    if (n > 19) {
      str += tens[Math.floor(n / 10)] + " ";
      n = n % 10;
    }

    if (n > 0) {
      str += ones[n] + " ";
    }

    return str.trim();
  };

  let result = "";

  const crore = Math.floor(num / 10000000);
  num %= 10000000;

  const lakh = Math.floor(num / 100000);
  num %= 100000;

  const thousand = Math.floor(num / 1000);
  num %= 1000;

  const hundred = num;

  if (crore) result += convertBelowThousand(crore) + " Crore ";
  if (lakh) result += convertBelowThousand(lakh) + " Lakh ";
  if (thousand) result += convertBelowThousand(thousand) + " Thousand ";
  if (hundred) result += convertBelowThousand(hundred);

  return result.trim() + " Only";
};

/* ================= COMPONENT ================= */

const BillPDF = ({ bill, owner }) => {
  const isPaid = (bill?.status || "").toLowerCase().trim() === "paid";

  const previousDue =
    bill?.total_due && bill?.amount
      ? Number(bill.total_due) - Number(bill.amount)
      : 0;

  // ✅ FIX: correct grand total even after payment
  const grandTotal = isPaid
    ? Number(bill?.paid_amount || bill?.total_due || bill?.amount || 0)
    : Number(bill?.total_due || 0);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.container}>

          {/* ✅ PAID WATERMARK */}
          {isPaid && (
            <Text style={styles.paidStamp}>PAID</Text>
          )}

          {/* ===== HEADER ===== */}
          <View style={styles.header}>
            <Text style={styles.societyName}>
              VRINDAVAN BABUBHAI MORWALA SRA CHS LTD
            </Text>
            <Text style={styles.societyAddress}>
              Majas Wadi, Majas Road, Jogeshwari (E), Mumbai - 60
            </Text>
            <Text style={styles.regNo}>
              Reg No: NUM/SRA/HSG (TC) 10976/2005
            </Text>
          </View>

          {/* ===== INFO ===== */}
          <View style={styles.infoBox}>
            <View style={styles.infoLeft}>
              <Text>
                <Text style={styles.label}>Name : </Text>
                {bill?.owner_name || "-"}
              </Text>
              <Text>
                <Text style={styles.label}>Flat No. : </Text>
                {bill?.flat_number || "-"}
              </Text>
              <Text>
                <Text style={styles.label}>Bill for the Month of :</Text>{" "}
                {bill?.month || "-"}
              </Text>
            </View>

            <View style={styles.infoRight}>
              <Text>
                <Text style={styles.label}>Bill No : </Text>
                {bill?.bill_no}
              </Text>
              <Text>
                <Text style={styles.label}>Bill Date : </Text>
                {formatDate(bill?.bill_date)}
              </Text>
              <Text>
                <Text style={styles.label}>Due Date : </Text>
                {formatDate(bill?.due_date)}
              </Text>
            </View>
          </View>

          {/* ===== TABLE HEADER ===== */}
          <View style={styles.tableHeader}>
            <Text style={styles.colSr}>Sr. No.</Text>
            <Text style={styles.colPart}>Particulars</Text>
            <Text style={styles.colAmt}>Amount (₹)</Text>
          </View>

          {/* ===== MAIN ROW ===== */}
          <View style={styles.tableRow}>
            <Text style={styles.colSr}>1</Text>
            <Text style={styles.colPart}>
              {bill?.bill_title || "Maintenance Charges"}
            </Text>
            <Text style={styles.colAmt}>
              {Number(bill?.amount || 0).toFixed(2)}
            </Text>
          </View>

          {/* ===== PREVIOUS DUE ===== */}
          {previousDue > 0 && (
            <View style={styles.tableRow}>
              <Text style={styles.colSr}>2</Text>
              <Text style={styles.colPart}>Previous Dues</Text>
              <Text style={styles.colAmt}>
                {Number(previousDue).toFixed(2)}
              </Text>
            </View>
          )}

          {/* ===== TOTALS TABLE ===== */}
          <View style={styles.totalsTable}>
            <View style={styles.totalsRow}>
              <Text style={styles.totalsLeft}>Total :</Text>
              <Text style={styles.totalsRight}>
                {Number(bill?.amount || 0).toFixed(2)}
              </Text>
            </View>

            <View style={styles.totalsRow}>
              <Text style={styles.totalsLeft}>Add : Dues</Text>
              <Text style={styles.totalsRight}>
                {Number(previousDue || 0).toFixed(2)}
              </Text>
            </View>

            <View style={styles.totalsRow}>
              <Text style={styles.totalsLeft}>Add : Interest on Dues</Text>
              <Text style={styles.totalsRight}>
                {Number(bill?.interest || 0).toFixed(2)}
              </Text>
            </View>

            <View style={styles.grandRow}>
              <Text style={[styles.totalsLeft, styles.grandText]}>
                Grand Total :
              </Text>
              <Text style={[styles.totalsRight, styles.grandText]}>
                ₹{" "}
                {grandTotal.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                })} {isPaid && (
              <Text style={{ fontSize: 12, fontWeight: "bold" }}>
              PAID
              </Text>
          )}
              </Text>
            </View>
          </View>

          {/* ===== AMOUNT IN WORDS ===== */}
          <View style={styles.wordsBox}>
            <Text>( Rupees : {numberToWords(grandTotal)} )</Text>
          </View>

          {/* ===== PAYMENT INFO (only when paid) ===== */}
          {/* {isPaid && (
            <View style={{ marginTop: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold" }}>
                Payment Status: PAID
              </Text>
              <Text style={{ fontSize: 9 }}>
                Paid Amount: ₹ {Number(grandTotal).toFixed(2)}
              </Text>
            </View>
          )} */}

          {/* ===== INSTRUCTIONS ===== */}
          <View style={styles.instructionBox}>
            <Text style={styles.instructionText}>
              1) ISSUE CHEQUE IN THE NAME OF "VRINDAVAN BABUBHAI MORWALA SRA CHS LTD"
            </Text>
            <Text style={styles.instructionText}>
              2) KINDLY MENTION YOUR FLAT NO. CONTACT NO BEHIND YOUR CHEQUE PROPERLY.
            </Text>
            <Text style={styles.instructionText}>
              3) FOR LATE PAYMENT INTEREST WILL BE CHARGED @18% P.A.
            </Text>
            <Text style={styles.instructionText}>
              4) CHEQUE BOUNCING CHARGES WILL BE DEBITED RS. 281
            </Text>
            <Text style={styles.instructionText}>
              5) CASH PAYMENT WILL NOT BE ACCEPTED. FOLLOW SOCIETY RULES STRICTLY.
            </Text>

            <Text style={styles.forSociety}>
              FOR VRINDAVAN BABUBHAI MORWALA SRA CHS LTD
            </Text>
          </View>

          {/* ===== FOOTER ===== */}
          <View style={styles.footer}>
            <Text>E. & O. E.</Text>
            <Text>SECRETARY / TREASURER</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default BillPDF;
