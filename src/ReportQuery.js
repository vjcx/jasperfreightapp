import React, { useState } from "react";
import axios from "axios";
import { makeStyles } from "@mui/styles";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import TextField from "@mui/material/TextField";
import Title from "./Title";

const useStyles = makeStyles(theme => ({
  paper: {
    padding: theme.spacing(2),
    display: "flex",
    overflow: "auto",
    flexDirection: "column"
  },
  root: {
    zIndex: 1,
    overflow: "hidden",
    display: "flex",
    width: "100%",
    minHeight: "100vh"
  },
  button: {
    marginTop: theme.spacing(2)
  }
}));

export default function Dashboard() {
  const classes = useStyles();

  const [selectedDateStart, setSelectedDateStart] = useState(
    new Date("2017-11-28T21:11:54")
  );
  const [selectedDateEnd, setSelectedDateEnd] = useState(
    new Date("2017-12-28T21:11:54")
  );

  const [pdfURL, setPdfURL] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleStartDateChange(date) {
    setSelectedDateStart(date);
  }

  function handleEndDateChange(date) {
    setSelectedDateEnd(date);
  }

  function parseDate(date) {
    const [day, month, year] = date.split("/");
    return `${year}-${month}-${day}`;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsLoading(true);
    const form = event.target;
    const fmData = new FormData(form);

    // eslint-disable-next-line
    for (let name of fmData.keys()) {
      const parsedValue = parseDate(fmData.get(name));
      fmData.set(name, parsedValue);
      console.log(fmData.get(name));
    }

    const jsonData = JSON.stringify(Object.fromEntries(fmData));
    console.log(jsonData);
    const headers = {
      "Content-Type": "application/json"
    };

    let res = await axios.post(
      "http://127.0.0.1:8080/api/report/pdf",
      jsonData,
      {
        headers: headers,
        responseType: "blob"
      }
    );

    const file = new Blob([res.data], { type: "application/pdf" });

    const fileURL = URL.createObjectURL(file);
    setIsLoading(false);
    return setPdfURL(fileURL);

    // fetch("http://127.0.0.1:8080/api/report/pdf", {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //     // "Accept": "application/json"
    //     // "Content-Type": "multipart/form-data"
    //   },
    //   mode: "no-cors",
    //   // body: data
    //   body: jsonData
    // });
  }

  return (
    <Grid container spacing={3}>
      {/* Create Report fromQuery */}
      <Grid item xs={12}>
        <Paper className={classes.paper}>
          <Title>Query</Title>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <form onSubmit={handleSubmit}>
              <Grid container justifyContent="space-around">
                <DatePicker
                  label="Start Date"
                  inputFormat="dd/MM/yyyy"
                  value={selectedDateStart}
                  onChange={handleStartDateChange}
                  renderInput={(params) => (
                    <TextField {...params} id="start-date" name="startDate" />
                  )}
                />
                <DatePicker
                  label="End Date"
                  inputFormat="dd/MM/yyyy"
                  value={selectedDateEnd}
                  onChange={handleEndDateChange}
                  renderInput={(params) => (
                    <TextField {...params} id="end-date" name="endDate" />
                  )}
                />
                <Button
                  variant="contained"
                  color="secondary"
                  className={classes.button}
                  type="submit"
                >
                  Submit Query
                </Button>
              </Grid>
            </form>
          </LocalizationProvider>
        </Paper>
      </Grid>
      <Grid item xs={12}>
        <Paper className={classes.paper}>
          <Title>View Report</Title>
          {isLoading ? (
            <div className={classes.root}>
              <CircularProgress
                className={classes.progress}
                color="secondary"
                size="60"
              />
            </div>
          ) : (
            <object
              type="application/pdf"
              data={pdfURL}
              width="100%"
              height="820"
              style={{ overflow: "auto" }}
            >
              <Typography variant="body1">Display Pdf</Typography>
            </object>
          )}
        </Paper>
      </Grid>
    </Grid>
  );
}
