// {monthly}
useEffect(() => {
  const fetchData = async () => {
    try {
      const token = localStorage.getItem(TOKEN_KEY);

      const response = await axios.get(
        `${PUBLIC_ENDPOINT}/api/v1/tc/tenant/twoMonths?startDate=${formattedStartDate}&endDate=${apiMonth}`,
        {
          headers: getHeaders(token),
        }
      );
      let prevMonthSeries = response?.data?.events
        ?.filter((item, idx) => {
          let d = new Date(item.start);

          console.log(
            "prev",
            "start",
            d.getMonth(),
            "moment",
            apiMonth?.split("/")?.[0] - 1
          );
          if (d.getMonth() !== Number(apiMonth?.split("/")?.[0]) - 1) {
            console.log("matched prev");
            return true;
          }
        })
        .map((it, idx) => {
          return Number(it.title);
        });
      let currMonthSeries = response?.data?.events
        ?.filter((item, idx) => {
          let d = new Date(item.start);

          console.log(
            "curr month prev",
            "start",
            d.getMonth(),
            "moment",
            apiMonth?.split("/")?.[0] - 1
          );
          if (d.getMonth() === Number(apiMonth?.split("/")?.[0]) - 1) {
            console.log("matched curr");
            return true;
          }
        })
        .map((it, idx) => {
          return Number(it.title);
        });
      console.log("series: ", prevMonthSeries, currMonthSeries);
      const maxLength = Math.max(
        prevMonthSeries.length,
        currMonthSeries.length
      );
      console.log(
        "prev month",
        moment.months(Number(apiMonth?.split("/")?.[0]) - 1)
      );
      console.log(
        "prev month",
        moment.months(Number(formattedStartDate?.split("/")?.[0]) - 1)
      );
      const prevMonthName = moment(formattedStartDate, "MM/YYYY").format(
        "MMMM"
      );
      const currMonthName = moment(apiMonth, "MM/YYYY").format("MMMM");

      const mergedChartData = Array.from({ length: maxLength }, (_, i) => {
        const entry = { start: i + 1 };

        if (prevMonthSeries[i] !== undefined) {
          entry[prevMonthName] = prevMonthSeries[i];
        }

        if (currMonthSeries[i] !== undefined) {
          entry[currMonthName] = currMonthSeries[i];
        }

        return entry;
      });

      console.log("merged", mergedChartData);

      setMonth(mergedChartData);
    } catch (err) {
      toast.error("Failed to fetch data");
    }
  };

  fetchData();
}, [apiMonth, formattedStartDate]);
