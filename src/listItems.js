import React from "react";
import { NavLink } from "react-router-dom";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import BarChartIcon from "@mui/icons-material/BarChart";
import LayersIcon from "@mui/icons-material/Layers";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import Collapse from "@mui/material/Collapse";
import { makeStyles } from "@mui/styles";

const useStyles = makeStyles(theme => ({
  nested: {
    paddingLeft: theme.spacing(6)
  }
}));

export function MainListItems() {
  const classes = useStyles();
  const [reportTabOpen, setReportTabOpen] = React.useState(false);
  const [formTabOpen, setFormTabOpen] = React.useState(false);
  function handleReportTabClick() {
    setReportTabOpen(!reportTabOpen);
    setFormTabOpen(false);
  }

  function handleFormTabClick() {
    setFormTabOpen(!formTabOpen);
    setReportTabOpen(false);
  }
  return (
    <div>
      <NavLink
        end
        to="/"
        style={({ isActive }) => ({
          textDecoration: "none",
          color: isActive ? "#fdd835" : "#616161",
          fontWeight: isActive ? "bold" : "normal"
        })}
      >
        <ListItem button>
          <ListItemIcon>
            <DashboardIcon />
          </ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItem>
      </NavLink>

      <NavLink
        to="/agents"
        style={({ isActive }) => ({
          textDecoration: "none",
          color: isActive ? "#fdd835" : "#616161",
          fontWeight: isActive ? "bold" : "normal"
        })}
      >
        <ListItem button>
          <ListItemIcon>
            <PeopleIcon />
          </ListItemIcon>
          <ListItemText primary="Profiles" />
        </ListItem>
      </NavLink>

      <ListItem button onClick={handleReportTabClick}>
        <ListItemIcon>
          <BarChartIcon />
        </ListItemIcon>
        <ListItemText primary="Reports" />
        {reportTabOpen ? <ExpandLess /> : <ExpandMore />}
      </ListItem>
      <Collapse in={reportTabOpen} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          <NavLink
            to="/query"
            style={({ isActive }) => ({
              textDecoration: "none",
              color: isActive ? "#fdd835" : "#616161"
            })}
          >
            <ListItem button className={classes.nested}>
              <ListItemText primary="Data of Traffic" variant="body1" />
            </ListItem>
          </NavLink>
          <NavLink
            to="#"
            style={({ isActive }) => ({
              textDecoration: "none",
              color: isActive ? "#fdd835" : "#616161"
            })}
          >
            <ListItem button className={classes.nested}>
              <ListItemText primary="Nationality of Vessels" variant="body1" />
            </ListItem>
          </NavLink>

          <NavLink
            to="#"
            style={({ isActive }) => ({
              textDecoration: "none",
              color: isActive ? "#fdd835" : "#616161"
            })}
          >
            <ListItem button className={classes.nested}>
              <ListItemText
                primary="Inward Container Traffic"
                variant="body1"
              />
            </ListItem>
          </NavLink>
        </List>
      </Collapse>

      <ListItem button onClick={handleFormTabClick}>
        <ListItemIcon>
          <LayersIcon />
        </ListItemIcon>
        <ListItemText primary="Forms" />
        {formTabOpen ? <ExpandLess /> : <ExpandMore />}
      </ListItem>
      <Collapse in={formTabOpen} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          <NavLink
            to="/PilotageChit"
            style={({ isActive }) => ({
              textDecoration: "none",
              color: isActive ? "#fdd835" : "#616161"
            })}
          >
            <ListItem button className={classes.nested}>
              <ListItemText primary="Pilotage Chit" variant="body2" />
            </ListItem>
          </NavLink>
          <NavLink
            to="/MastersDeclaration"
            style={({ isActive }) => ({
              textDecoration: "none",
              color: isActive ? "#fdd835" : "#616161"
            })}
          >
            <ListItem button className={classes.nested}>
              <ListItemText primary="Masters Declaration" variant="body2" />
            </ListItem>
          </NavLink>
        </List>
      </Collapse>
    </div>
  );
}

export function SecondaryListItems() {
  return (
    <div>
      <ListSubheader inset>Saved reports</ListSubheader>
      <NavLink
        to="/GenericReport"
        style={({ isActive }) => ({
          textDecoration: "none",
          color: isActive ? "#fdd835" : "#616161"
        })}
      >
        <ListItem button>
          <ListItemIcon>
            <AssignmentIcon />
          </ListItemIcon>
          <ListItemText primary="Current month" />
        </ListItem>
      </NavLink>
      <NavLink
        to="#"
        activeStyle={{
          color: "#fdd835",
          textDecoration: "none"
        }}
        style={{
          textDecoration: "none",
          color: "#616161"
        }}
      >
        <ListItem button>
          <ListItemIcon>
            <AssignmentIcon />
          </ListItemIcon>
          <ListItemText primary="Last quarter" />
        </ListItem>
      </NavLink>
      <NavLink
        to="#"
        activeStyle={{
          color: "#fdd835",
          textDecoration: "none"
        }}
        style={{
          textDecoration: "none",
          color: "#616161"
        }}
      >
        <ListItem button>
          <ListItemIcon>
            <AssignmentIcon />
          </ListItemIcon>
          <ListItemText primary="Year End" />
        </ListItem>
      </NavLink>
    </div>
  );
}
