"use client"
import { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  MenuItem,
  Alert,
  CircularProgress,
  Grid,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

type FormState = {
  to: string;
  from_email: string;
  template: string;
  user_first_name: string;
  referred_user_name: string;
  course_name: string;
  currency: string;
  referral_value: string;
  referral_tracking_page_url: string;
};

const templates = [
  { value: "medbuddy_referral_followup", label: "Medbuddy Referral Followup" },
  { value: "system_notifications", label: "System Notifications" },
  { value: "system_updates", label: "System Updates" },
  { value: "company_updates", label: "Company Updates" },
  { value: "payment_receipt", label: "Payment Receipt" },
  { value: "congrats", label: "Congrats" },
  { value: "discount_offer", label: "Discount Offer" },
  { value: "promo", label: "Promo" },
];

const Index = () => {
  const [form, setForm] = useState<FormState>({
    to: "",
    from_email: "Medbuddy <info@medbuddyafrica.com>",
    template: "medbuddy_referral_followup",
    user_first_name: "",
    referred_user_name: "",
    course_name: "",
    currency: "NGN",
    referral_value: "0.00",
    referral_tracking_page_url: "https://example.com/app/referrals",
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(
        "https://example.com/api/workflow/send-email/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || "Request failed");

      setResult(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const styles = {
    position: 'absolute' as const,
    top: '10px',
    left: '10px',
    width: '100px',
    height: 'auto',
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fa" }}>
      {/* Header */}
      <Box
        sx={{
          width: "100%",
          py: 5,
          px: 2,
          background: "linear-gradient(to right, #0054e5, #0040b0)",
        }}
      >
        <div style={styles}>
          <img className="object-contain h-20 w-26" src="data:image/jpeg;base64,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" alt="" />
        </div>
        <Box sx={{ maxWidth: 720, mx: "auto" }}>
          <Typography variant="h4" fontWeight="bold" color="white">
            Trigger Email Workflow
          </Typography>
          <Typography variant="body1" sx={{ mt: 1, color: "rgba(255,255,255,0.75)" }}>
            Submit the required fields to trigger the approved automation workflow for email delivery.
          </Typography>
        </Box>
      </Box>

      {/* Form Card */}
      <Box sx={{ maxWidth: 720, mx: "auto", px: 2, mt: -3 }}>
        <Card elevation={6} sx={{ borderRadius: 3 }}>
          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
            <Typography variant="h6" gutterBottom>
              Workflow Details
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Fill in the fields below and hit send.
            </Typography>

            <form onSubmit={onSubmit}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                {/* To */}
                <TextField
                  label="To (recipient email)"
                  type="email"
                  placeholder="recipient@example.com"
                  value={form.to}
                  onChange={(e) => update("to", e.target.value)}
                  required
                  fullWidth
                  size="small"
                />

                {/* From */}
                <TextField
                  label="From"
                  value={form.from_email}
                  onChange={(e) => update("from_email", e.target.value)}
                  required
                  fullWidth
                  size="small"
                />

                {/* Template */}
                <TextField
                  label="Template"
                  select
                  value={form.template}
                  onChange={(e) => update("template", e.target.value)}
                  fullWidth
                  size="small"
                >
                  {templates.map((t) => (
                    <MenuItem key={t.value} value={t.value}>
                      {t.label}
                    </MenuItem>
                  ))}
                </TextField>

                {/* Two-column rows */}
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="User First Name"
                      placeholder="John"
                      value={form.user_first_name}
                      onChange={(e) => update("user_first_name", e.target.value)}
                      fullWidth
                      size="small"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Referred User Name"
                      placeholder="Jane"
                      value={form.referred_user_name}
                      onChange={(e) => update("referred_user_name", e.target.value)}
                      required
                      fullWidth
                      size="small"
                    />
                  </Grid>
                </Grid>

                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Course Name"
                      placeholder="Anatomy 101"
                      value={form.course_name}
                      onChange={(e) => update("course_name", e.target.value)}
                      required
                      fullWidth
                      size="small"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Currency"
                      value={form.currency}
                      onChange={(e) => update("currency", e.target.value)}
                      required
                      fullWidth
                      size="small"
                    />
                  </Grid>
                </Grid>

                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Referral Value"
                      value={form.referral_value}
                      onChange={(e) => update("referral_value", e.target.value)}
                      required
                      fullWidth
                      size="small"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Referral Tracking URL"
                      value={form.referral_tracking_page_url}
                      onChange={(e) => update("referral_tracking_page_url", e.target.value)}
                      required
                      fullWidth
                      size="small"
                    />
                  </Grid>
                </Grid>

                {/* Submit */}
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  fullWidth
                  size="large"
                  startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
                  sx={{
                    mt: 1,
                    background: "linear-gradient(to right, #0054e5, #0040b0)",
                    fontWeight: 600,
                    textTransform: "none",
                    fontSize: "1rem",
                    "&:hover": { opacity: 0.9, background: "linear-gradient(to right, #0054e5, #0040b0)" },
                  }}
                >
                  {loading ? "Sending…" : "Trigger Workflow"}
                </Button>
              </Box>
            </form>

            {/* Error */}
            {error && (
              <Alert severity="error" sx={{ mt: 3 }}>
                {error}
              </Alert>
            )}

            {/* Result */}
            {result && (
              <Box sx={{ mt: 3 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                  <CheckCircleIcon fontSize="small" sx={{ color: "#16a34a" }} />
                  <Typography variant="body2" fontWeight={600} sx={{ color: "#16a34a" }}>
                    Success
                  </Typography>
                </Box>
                <Box
                  component="pre"
                  sx={{
                    bgcolor: "#111827",
                    color: "#34d399",
                    p: 2,
                    borderRadius: 2,
                    fontSize: "0.875rem",
                    overflowX: "auto",
                  }}
                >
                  {JSON.stringify(result, null, 2)}
                </Box>
              </Box>
            )}
          </CardContent>
        </Card>

        <Typography variant="caption" display="block" textAlign="center" sx={{ mt: 3, pb: 4, color: "text.secondary" }}>
          POST → https://example.com/api/workflow/send-email/
        </Typography>
      </Box>
    </Box >
  );
};

export default Index;
