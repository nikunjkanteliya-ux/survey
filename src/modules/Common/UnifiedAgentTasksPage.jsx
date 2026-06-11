import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Chip,
  IconButton,
  Tabs,
  Tab,
  TextField,
  InputAdornment,
  Stack,
  Button,
  Menu,
  MenuItem,
  Tooltip,
  Badge,
} from "@mui/material";
import {
  Visibility as VisibilityIcon,
  Assignment as AssignmentIcon,
  Send as SendIcon,
  Search as SearchIcon,
  FilterList as FilterListIcon,
  PriorityHigh as PriorityHighIcon,
} from "@mui/icons-material";
import { mockCases } from "../../los/mockCases";
import { getUser, getUserRole, can, LosPermissions } from "../../los/rbac";

export default function UnifiedAgentTasksPage() {
  const navigate = useNavigate();
  const user = getUser();
  const roleKey = getUserRole();

  const [activeTab, setActiveTab] = useState(0); // 0 = All, 1 = Pending, 2 = Completed
  const [searchQuery, setSearchQuery] = useState("");
  const [filterAnchor, setFilterAnchor] = useState(null);
  const [fiTypeFilter, setFiTypeFilter] = useState("all");

  // Get tasks based on user role
  const userTasks = useMemo(() => {
    let tasks = [];

    if (can(LosPermissions.FI_EXECUTE, roleKey)) {
      tasks = [
        ...tasks,
        ...mockCases.filter(
          (c) => c.module === "FI" && c.assignedTo === user?.agentId,
        ),
      ];
    }

    if (can(LosPermissions.FCU_SCREEN, roleKey)) {
      tasks = [
        ...tasks,
        ...mockCases.filter(
          (c) => c.module === "FCU" && c.assignedTo === user?.agentId,
        ),
      ];
    }

    if (can(LosPermissions.PD_EXECUTE, roleKey)) {
      tasks = [...tasks, ...mockCases.filter((c) => c.module === "PD")];
    }

    return tasks;
  }, [roleKey, user]);

  // Filter tasks by tab
  const filteredTasks = useMemo(() => {
    let filtered = userTasks;

    // Tab filter
    if (activeTab === 1) {
      filtered = filtered.filter((t) =>
        [
          "Pending",
          "Agent Allocated",
          "WIP",
          "In-Progress",
          "Unclaimed",
        ].includes(t.status),
      );
    } else if (activeTab === 2) {
      filtered = filtered.filter((t) => t.status === "Completed");
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (t) =>
          t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.borrowerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.loanType.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Form Type filter (module + FI type based)
    if (fiTypeFilter !== "all") {
      filtered = filtered.filter((t) => {
        // Handle module-based filters
        if (fiTypeFilter === "PD") return t.module === "PD";
        if (fiTypeFilter === "FCU") return t.module === "FCU";
        // Handle FI type filters
        return t.module === "FI" && t.fiType === fiTypeFilter;
      });
    }

    return filtered;
  }, [userTasks, activeTab, searchQuery, fiTypeFilter]);

  const getStatusColor = (status) => {
    const statusColors = {
      Pending: "#ff9800",
      "Agent Allocated": "#2196f3",
      Completed: "#4caf50",
      WIP: "#9c27b0",
      "In-Progress": "#3f51b5",
      Unclaimed: "#f44336",
      Rejected: "#d32f2f",
    };
    return statusColors[status] || "#757575";
  };

  const getPriorityColor = (priority) => {
    const priorities = {
      High: "#ef4444",
      Escalated: "#dc2626",
      Normal: "#10b981",
      Low: "#6b7280",
    };
    return priorities[priority] || "#6b7280";
  };

  const handleViewDetails = (task) => {
    if (task.status === "Completed") {
      // For completed tasks, show the report
      let reportUrl = '';
      if (task.module === "FI") {
        if (task.fiType === "Valuation") reportUrl = `/fi/valuation-report/${task.id}`;
        else if (task.fiType === "Legal") reportUrl = `/fi/legal-report/${task.id}`;
        else reportUrl = `/fi/report/${task.id}`;
      } else if (task.module === "PD") {
        reportUrl = `/pd/report/${task.id}`;
      } else if (task.module === "FCU") {
        reportUrl = `/fcu/report/${task.id}`;
      }

      if (reportUrl) {
         navigate(reportUrl);
         return;
      }
    }

    // Default view details behavior
    if (task.module === "FI") {
      navigate(`/fi/tasks/${task.id}`);
    } else if (task.module === "FCU") {
      navigate(`/fcu/cases/${task.id}`);
    } else if (task.module === "PD") {
      navigate(`/pd/tasks/${task.id}`);
    }
  };

  const handleStartForm = (task) => {
    let formUrl = '';
    if (task.module === "FI") {
      if (task.fiType === "Valuation") {
        formUrl = `/fi/valuation-form/${task.id}`;
      } else if (task.fiType === "Legal") {
        formUrl = `/fi/legal-form/${task.id}`;
      } else {
        formUrl = `/fi/form/${task.id}`;
      }
    } else if (task.module === "PD") {
      formUrl = `/pd/form/${task.id}`;
    } else if (task.module === "FCU") {
      formUrl = `/fcu/form/${task.id}`;
    }
    
    // Open form in new tab
    if (formUrl) {
      window.open(formUrl, '_blank');
    }
  };

  const tabCounts = useMemo(() => {
    const all = userTasks.length;
    const pending = userTasks.filter((t) =>
      [
        "Pending",
        "Agent Allocated",
        "WIP",
        "In-Progress",
        "Unclaimed",
      ].includes(t.status),
    ).length;
    const completed = userTasks.filter((t) => t.status === "Completed").length;
    return { all, pending, completed };
  }, [userTasks]);

  return (
    <Box sx={{ bgcolor: "#F8FAFC", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            fontWeight={800}
            color="#0d4689"
            gutterBottom
          >
            My Tasks
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Field Agent: {user?.name || "Unknown"}
          </Typography>
        </Box>

        {/* Tab Bar & Search */}
        <Card
          sx={{
            mb: 3,
            borderRadius: 2,
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          }}
        >
          <CardContent sx={{ pb: "16px !important" }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)}>
                <Tab label={`All (${tabCounts.all})`} />
                <Tab label={`Pending (${tabCounts.pending})`} />
                <Tab label={`Completed (${tabCounts.completed})`} />
              </Tabs>

              <Stack direction="row" spacing={2}>
                <TextField
                  size="small"
                  placeholder="Search by ID, Name, Loan Type..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ minWidth: 300 }}
                />

                <Tooltip title="Filter by FI Type">
                  <IconButton onClick={(e) => setFilterAnchor(e.currentTarget)}>
                    <Badge
                      color="primary"
                      variant="dot"
                      invisible={fiTypeFilter === "all"}
                    >
                      <FilterListIcon />
                    </Badge>
                  </IconButton>
                </Tooltip>

                <Menu
                  anchorEl={filterAnchor}
                  open={Boolean(filterAnchor)}
                  onClose={() => setFilterAnchor(null)}
                >
                  <MenuItem
                    onClick={() => {
                      setFiTypeFilter("all");
                      setFilterAnchor(null);
                    }}
                  >
                    All Forms
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      setFiTypeFilter("Residence");
                      setFilterAnchor(null);
                    }}
                  >
                    Field Verification (FI)
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      setFiTypeFilter("Valuation");
                      setFilterAnchor(null);
                    }}
                  >
                    Property Valuation
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      setFiTypeFilter("Legal");
                      setFilterAnchor(null);
                    }}
                  >
                    Legal Opinion
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      setFiTypeFilter("PD");
                      setFilterAnchor(null);
                    }}
                  >
                    Personal Discussion (PD)
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      setFiTypeFilter("FCU");
                      setFilterAnchor(null);
                    }}
                  >
                    Document Verification (FCU)
                  </MenuItem>
                </Menu>
              </Stack>
            </Box>
          </CardContent>
        </Card>

        {/* Task Cards Grid */}
        {filteredTasks.length === 0 ? (
          <Card sx={{ p: 6, textAlign: "center", borderRadius: 2 }}>
            <Typography variant="h6" color="text.secondary">
              No tasks found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Try adjusting your filters or check back later
            </Typography>
          </Card>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
                lg: "repeat(4, 1fr)",
              },
              gap: 3,
            }}
          >
            {filteredTasks.map((task) => (
              <Card
                key={task.id}
                sx={{
                  borderRadius: 2,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  transition: "all 0.3s ease",
                  border: "1px solid #E5E7EB",
                  "&:hover": {
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    transform: "translateY(-4px)",
                    borderColor: "#0d4689",
                  },
                }}
              >
                <CardContent sx={{ p: 2.5 }}>
                  {/* Header Row: ID + Status + Priority */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      mb: 2,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 0.5,
                      }}
                    >
                      <Typography variant="h6" fontWeight={800} color="#0d4689">
                        {task.id}
                      </Typography>
                      
                      {/* TAT Urgency Bar */}
                      <Box sx={{ mt: 0.5, mb: 1 }}>
                         <Stack direction="row" spacing={1} alignItems="center">
                            <Box sx={{ width: 40, height: 4, bgcolor: task.priority === 'High' ? '#ef4444' : '#10b981', borderRadius: 1 }} />
                            <Typography variant="caption" sx={{ fontWeight: 800, color: task.priority === 'High' ? '#b91c1c' : '#059669', fontSize: '0.6rem' }}>
                               DUE IN 4H 20M
                            </Typography>
                         </Stack>
                      </Box>

                      {task.priority && (
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5,
                          }}
                        >
                          {(task.priority === "High" ||
                            task.priority === "Escalated") && (
                            <PriorityHighIcon
                              sx={{
                                fontSize: 14,
                                color: getPriorityColor(task.priority),
                              }}
                            />
                          )}
                          <Typography
                            variant="caption"
                            sx={{
                              fontWeight: 700,
                              color: getPriorityColor(task.priority),
                            }}
                          >
                            {task.priority}
                          </Typography>
                        </Box>
                      )}
                    </Box>
                    <Chip
                      label={task.status}
                      size="small"
                      sx={{
                        bgcolor: getStatusColor(task.status),
                        color: "white",
                        fontWeight: 700,
                        fontSize: "0.7rem",
                      }}
                    />
                  </Box>

                  {/* Borrower Details */}
                  <Box sx={{ mb: 2, pb: 2, borderBottom: "1px solid #E5E7EB" }}>
                    <Box sx={{ display: "grid", gap: 1 }}>
                      <Box>
                        <Typography
                          variant="caption"
                          sx={{ color: "#64748B", fontWeight: 600 }}
                        >
                          Applicant Name
                        </Typography>
                        <Typography variant="body2" fontWeight={700}>
                          {task.borrowerName}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: 1,
                        }}
                      >
                        <Box>
                          <Typography
                            variant="caption"
                            sx={{ color: "#64748B", fontWeight: 600 }}
                          >
                            Loan Type
                          </Typography>
                          <Typography variant="body2" fontWeight={600}>
                            {task.loanType}
                          </Typography>
                        </Box>
                        <Box>
                          <Typography
                            variant="caption"
                            sx={{ color: "#64748B", fontWeight: 600 }}
                          >
                            Amount
                          </Typography>
                          <Typography
                            variant="body2"
                            fontWeight={700}
                            color="primary"
                          >
                            ₹{(task.amount / 100000).toFixed(2)}L
                          </Typography>
                        </Box>
                      </Box>

                      {task.fiType && (
                        <Box>
                          <Typography
                            variant="caption"
                            sx={{ color: "#64748B", fontWeight: 600 }}
                          >
                            FI Type
                          </Typography>
                          <Typography variant="body2" fontWeight={600}>
                            {task.fiType}
                          </Typography>
                        </Box>
                      )}

                      {task.area && task.city && (
                        <Box>
                          <Typography
                            variant="caption"
                            sx={{ color: "#64748B", fontWeight: 600 }}
                          >
                            Location
                          </Typography>
                          <Typography variant="body2" fontWeight={600}>
                            {task.area}, {task.city} {task.pincode}
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  </Box>

                  {/* Action Buttons */}
                  <Box
                    sx={{
                      display: "flex",
                      gap: 1,
                      justifyContent: "space-between",
                    }}
                  >
                    <Tooltip title="View Details">
                      <IconButton
                        size="small"
                        onClick={() => handleViewDetails(task)}
                        sx={{
                          bgcolor: "#EFF6FF",
                          color: "#0d4689",
                          "&:hover": { bgcolor: "#DBEAFE" },
                        }}
                      >
                        <VisibilityIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Review Case">
                      <IconButton
                        size="small"
                        sx={{
                          bgcolor: "#FEF3C7",
                          color: "#D97706",
                          "&:hover": { bgcolor: "#FDE68A" },
                        }}
                      >
                        <AssignmentIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Start Form">
                      <IconButton
                        size="small"
                        onClick={() => handleStartForm(task)}
                        sx={{
                          bgcolor: "#D1FAE5",
                          color: "#059669",
                          "&:hover": { bgcolor: "#A7F3D0" },
                        }}
                      >
                        <SendIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
}
