
import { Card, CardContent } from "@/components/ui/card";
import { stats } from "@/data/mockData";



const DashboardPage = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card>
        <CardContent>Total Users: {stats.totalUsers}</CardContent>
      </Card>

      <Card>
        <CardContent>Total Orders: {stats.totalOrders}</CardContent>
      </Card>

      <Card>
        <CardContent>Revenue: ₹{stats.totalRevenue}</CardContent>
      </Card>

      <Card>
        <CardContent>Products: {stats.totalProducts}</CardContent>
      </Card>
    </div>
  );
}


export default DashboardPage
