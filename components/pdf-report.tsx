"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import type { ContractAnalysis } from "@/types/contract";

const styles = StyleSheet.create({
  page: {
    paddingTop: 40,
    paddingBottom: 48,
    paddingHorizontal: 40,
    fontSize: 11,
    fontFamily: "Helvetica",
    color: "#000000",
    backgroundColor: "#ffffff",
    lineHeight: 1.5,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  logoText: {
    color: "#ffffff",
    fontSize: 18,
    fontFamily: "Helvetica-Bold",
  },
  title: {
    fontSize: 24,
    fontFamily: "Helvetica-Bold",
    letterSpacing: -0.3,
    color: "#000000",
  },
  subtitle: {
    marginTop: 4,
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 2,
    color: "#4b5563",
  },
  metaBlock: {
    marginTop: 24,
  },
  metaLine: {
    marginBottom: 4,
    fontSize: 11,
    color: "#000000",
  },
  metaLabel: {
    fontFamily: "Helvetica-Bold",
    color: "#4b5563",
  },
  sectionTitle: {
    marginTop: 28,
    marginBottom: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e5e5",
    fontSize: 16,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    color: "#000000",
  },
  sectionTitleFirst: {
    marginTop: 0,
  },
  h3: {
    marginTop: 12,
    marginBottom: 4,
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 1,
    color: "#4b5563",
  },
  body: {
    fontSize: 11,
    color: "#000000",
    marginBottom: 4,
  },
  flagExplanation: {
    marginTop: 10,
    fontSize: 11,
    color: "#000000",
    lineHeight: 1.55,
  },
  listItem: {
    flexDirection: "row",
    marginBottom: 6,
    paddingLeft: 8,
  },
  bullet: {
    width: 12,
    fontSize: 11,
    color: "#000000",
  },
  listText: {
    flex: 1,
    fontSize: 11,
    color: "#000000",
  },
  flagCard: {
    marginTop: 12,
    paddingLeft: 6,
    borderLeftWidth: 6,
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderTopColor: "#e5e5e5",
    borderRightColor: "#e5e5e5",
    borderBottomColor: "#e5e5e5",
    borderRadius: 4,
    overflow: "hidden",
  },
  flagCardHigh: {
    borderLeftColor: "#dc2626",
    backgroundColor: "#fef2f2",
  },
  flagCardMod: {
    borderLeftColor: "#f97316",
    backgroundColor: "#fff7ed",
  },
  flagInner: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#ffffff",
  },
  flagHeader: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    marginBottom: 4,
  },
  badge: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 3,
    marginRight: 8,
    marginBottom: 4,
  },
  badgeHigh: {
    backgroundColor: "#dc2626",
  },
  badgeMod: {
    backgroundColor: "#ea580c",
  },
  badgeText: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    color: "#ffffff",
  },
  flagTitle: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    color: "#000000",
    flexShrink: 1,
  },
  quote: {
    marginTop: 10,
    paddingLeft: 10,
    borderLeftWidth: 2,
    borderLeftColor: "#e5e5e5",
    fontSize: 11,
    fontStyle: "italic",
    color: "#4b5563",
  },
  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 2,
    borderBottomColor: "#000000",
    backgroundColor: "#f5f5f5",
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginTop: 12,
  },
  thTerm: {
    width: "32%",
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#000000",
  },
  thDef: {
    flex: 1,
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#000000",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e5e5",
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  rowAlt: {
    backgroundColor: "#fafafa",
  },
  tdTerm: {
    width: "32%",
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#000000",
    paddingRight: 8,
  },
  tdDef: {
    flex: 1,
    fontSize: 11,
    color: "#000000",
    lineHeight: 1.55,
  },
  footer: {
    marginTop: 36,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "#e5e5e5",
    textAlign: "center",
    fontSize: 9,
    color: "#4b5563",
  },
});

export type PdfReportProps = {
  documentName: string;
  analysis: ContractAnalysis;
  generatedAt: Date;
};

export function PdfReport({
  documentName,
  analysis,
  generatedAt,
}: PdfReportProps) {
  const { summary, red_flags, jargon } = analysis;
  const dateStr = generatedAt.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Document title="ContractClarity Report" producer="ContractClarity">
      <Page size="LETTER" style={styles.page} wrap>
        <View style={styles.headerRow}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>CC</Text>
          </View>
          <View>
            <Text style={styles.title}>ContractClarity</Text>
            <Text style={styles.subtitle}>Contract analysis report</Text>
          </View>
        </View>

        <View style={styles.metaBlock}>
          <Text style={styles.metaLine}>
            <Text style={styles.metaLabel}>Document: </Text>
            {documentName}
          </Text>
          <Text style={styles.metaLine}>
            <Text style={styles.metaLabel}>Generated: </Text>
            {dateStr}
          </Text>
        </View>

        <Text style={[styles.sectionTitle, styles.sectionTitleFirst]}>
          Summary
        </Text>
        <Text style={styles.h3}>The bottom line</Text>
        <Text style={styles.body}>{summary.bottom_line}</Text>

        <Text style={styles.h3}>Your obligations</Text>
        {summary.obligations.map((item, i) => (
          <View key={`ob-${i}`} style={styles.listItem} wrap={false}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.listText}>{item}</Text>
          </View>
        ))}

        <Text style={styles.h3}>Termination rules</Text>
        {summary.termination_rules.map((item, i) => (
          <View key={`tr-${i}`} style={styles.listItem} wrap={false}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.listText}>{item}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Red flags</Text>
        {red_flags.map((flag, i) => {
          const high = flag.risk_level === "High";
          return (
            <View
              key={`rf-${i}`}
              style={[
                styles.flagCard,
                high ? styles.flagCardHigh : styles.flagCardMod,
              ]}
              wrap={false}
            >
              <View style={styles.flagInner}>
                <View style={styles.flagHeader}>
                  <View
                    style={[
                      styles.badge,
                      high ? styles.badgeHigh : styles.badgeMod,
                    ]}
                  >
                    <Text style={styles.badgeText}>
                      {high ? "High risk" : "Moderate risk"}
                    </Text>
                  </View>
                  <Text style={styles.flagTitle}>{flag.title}</Text>
                </View>
                <Text style={styles.quote}>
                  {"\u201c"}
                  {flag.original_quote}
                  {"\u201d"}
                </Text>
                <Text style={styles.flagExplanation}>{flag.explanation}</Text>
              </View>
            </View>
          );
        })}

        <Text style={styles.sectionTitle}>Jargon</Text>
        <View style={styles.tableHeader}>
          <Text style={styles.thTerm}>Term</Text>
          <Text style={styles.thDef}>Definition</Text>
        </View>
        {jargon.map((row, i) => (
          <View
            key={`jg-${i}`}
            style={[styles.tableRow, i % 2 === 1 ? styles.rowAlt : {}]}
            wrap={false}
          >
            <Text style={styles.tdTerm}>{row.term}</Text>
            <Text style={styles.tdDef}>{row.definition}</Text>
          </View>
        ))}

        <View wrap={false}>
          <Text style={styles.footer}>
            Prepared by ContractClarity — for discussion with qualified legal
            counsel only. Not legal advice.
          </Text>
        </View>
      </Page>
    </Document>
  );
}
