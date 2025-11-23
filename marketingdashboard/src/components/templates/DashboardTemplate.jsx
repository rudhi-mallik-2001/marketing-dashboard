import { useMemo } from "react";
import FilterPanel from "../organisms/FilterPanel";
import DataTable from "../organisms/DataTable";
import Pagination from "../molecules/Pagination";
import { usePagination } from "../../hooks/usePagination";
import DashboardCharts from "../organisms/DashboardCharts";

export default function DashboardTemplate() {
  const { data, pageInfo, updateParams, params, loading } = usePagination();

  const tableColumns = useMemo(() => {
    if (data.length === 0) return [];
    return Object.keys(data[0]).map((key) => ({
      key,
      label: key.replace(/_/g, " ").toUpperCase(),
      sortable: true,
    }));
  }, [data]);

  const handleSort = (key) => {
    updateParams({
      sortField: key,
      sortOrder:
        params.sortField === key && params.sortOrder === "asc"
          ? "desc"
          : "asc",
    });
  };

  return (
    <div className="dashboard-wrapper container-fluid">
      <div className="col-12 dashboard-row row">

        {/* LEFT SIDE */}
        <div className="left-section col-12 col-lg-8">

          <div className="filter-panel mb-3">
            <FilterPanel />
          </div>

          {/* Table Scroll */}
          <div className="table-scroll-area table-responsive">
            <DataTable
              loading={loading}
              columns={tableColumns}
              data={data}
              sortConfig={{
                key: params.sortField,
                order: params.sortOrder,
              }}
              onSort={handleSort}
            />
          </div>

          <Pagination
            pageInfo={pageInfo}
            onPageChange={(pg) => updateParams({ page: pg })}
          />
        </div>

        {/* RIGHT SIDE - CHARTS FIXED */}
        <div className="right-section col-12 col-lg-4">
          <div className="charts-container sticky-top overflow-hidden">
            <DashboardCharts />
          </div>
        </div>

      </div>
    </div>
  );
}
