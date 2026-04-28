<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const orders = ref([])
const loading = ref(true)
const searchKeyword = ref('')
const currentPage = ref(1)
const pageSize = ref(10)
const totalOrders = ref(0)

const loadOrders = async () => {
    loading.value = true
    try {
        const response = await fetch('http://127.0.0.1:5002/api/orders')
        if (response.ok) {
            const data = await response.json()
            orders.value = data.value || []
            totalOrders.value = orders.value.length
        }
    } catch (error) {
        console.error('加载订单失败:', error)
        orders.value = [
            { id: 'WC000001', customer_name: '梅西', product_name: '球星U盘 - 梅西', status: '生产中', order_time: '2026-04-28 10:00:00', delivery_address: '测试地址', production_quantity: 1 },
            { id: 'WC000002', customer_name: 'C罗', product_name: '球星U盘 - C罗', status: '已完成', order_time: '2026-04-27 14:30:00', delivery_address: '测试地址', production_quantity: 2 }
        ]
        totalOrders.value = orders.value.length
    } finally {
        loading.value = false
    }
}

const searchOrders = () => {
    const keyword = searchKeyword.value.toLowerCase()
    return orders.value.filter(order =>
        order.customer_name.toLowerCase().includes(keyword) ||
        order.product_name.toLowerCase().includes(keyword) ||
        order.id.toLowerCase().includes(keyword) ||
        (order.delivery_address && order.delivery_address.toLowerCase().includes(keyword))
    )
}

const getPagedOrders = () => {
    const filtered = searchOrders()
    const start = (currentPage.value - 1) * pageSize.value
    return filtered.slice(start, start + pageSize.value)
}

const getTotalPages = () => {
    return Math.ceil(searchOrders().length / pageSize.value)
}

const changePage = (page) => {
    if (page >= 1 && page <= getTotalPages()) {
        currentPage.value = page
    }
}

const deleteOrder = async (order) => {
    if (!confirm(`确定删除订单 ${order.id}？`)) return

    try {
        await fetch(`http://127.0.0.1:5002/api/orders/${order.id}`, { method: 'DELETE' })
        await loadOrders()
    } catch (error) {
        console.error('删除订单失败:', error)
        orders.value = orders.value.filter(o => o.id !== order.id)
    }
}

onMounted(() => {
    loadOrders()
})
</script>

<template>
    <div class="container">
        <header>
            <h1>订单管理</h1>
            <p>查看和管理定制订单</p>
        </header>

        <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 20px;">
                <div style="flex: 1; max-width: 400px;">
                    <input
                        type="text"
                        v-model="searchKeyword"
                        placeholder="搜索订单（客户姓名、产品名称、订单号）"
                        style="width: 100%; padding: 10px 14px; border: 2px solid #e2e8f0; border-radius: 8px; outline: none; transition: all 0.2s ease;"
                        @focus="$event.target.style.borderColor = '#3b82f6'"
                        @blur="$event.target.style.borderColor = '#e2e8f0'"
                    />
                </div>
                <div style="display: flex; gap: 10px;">
                    <button class="btn btn-secondary" @click="router.push('/voice-recognition')">
                        新建订单
                    </button>
                </div>
            </div>

            <div style="overflow-x: auto;">
                <table style="width: 100%; border-collapse: collapse; background-color: white;">
                    <thead>
                        <tr style="background-color: #f8fafc;">
                            <th style="padding: 14px; text-align: left; font-weight: 600; border-bottom: 2px solid #e2e8f0;">订单号</th>
                            <th style="padding: 14px; text-align: left; font-weight: 600; border-bottom: 2px solid #e2e8f0;">客户</th>
                            <th style="padding: 14px; text-align: left; font-weight: 600; border-bottom: 2px solid #e2e8f0;">产品</th>
                            <th style="padding: 14px; text-align: center; font-weight: 600; border-bottom: 2px solid #e2e8f0;">数量</th>
                            <th style="padding: 14px; text-align: left; font-weight: 600; border-bottom: 2px solid #e2e8f0;">状态</th>
                            <th style="padding: 14px; text-align: left; font-weight: 600; border-bottom: 2px solid #e2e8f0;">时间</th>
                            <th style="padding: 14px; text-align: center; font-weight: 600; border-bottom: 2px solid #e2e8f0;">操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-if="loading">
                            <td colspan="7" style="padding: 40px; text-align: center; color: #64748b;">
                                加载中...
                            </td>
                        </tr>
                        <tr v-else-if="getPagedOrders().length === 0">
                            <td colspan="7" style="padding: 40px; text-align: center; color: #64748b;">
                                暂无订单数据
                            </td>
                        </tr>
                        <tr v-for="order in getPagedOrders()" :key="order.id" style="border-bottom: 1px solid #e2e8f0;">
                            <td style="padding: 14px; font-weight: 500;">{{ order.id }}</td>
                            <td style="padding: 14px;">{{ order.customer_name }}</td>
                            <td style="padding: 14px;">{{ order.product_name }}</td>
                            <td style="padding: 14px; text-align: center;">{{ order.production_quantity || 1 }}</td>
                            <td style="padding: 14px;">
                                <span :style="{
                                    padding: '4px 12px',
                                    borderRadius: '16px',
                                    fontSize: '0.875rem',
                                    fontWeight: '500',
                                    backgroundColor: order.status === '已完成' ? '#f0fdf4' : order.status === '生产中' ? '#fef3c7' : '#f0f9ff',
                                    color: order.status === '已完成' ? '#166534' : order.status === '生产中' ? '#92400e' : '#1e40af'
                                }">
                                    {{ order.status }}
                                </span>
                            </td>
                            <td style="padding: 14px; color: #64748b;">{{ order.order_time }}</td>
                            <td style="padding: 14px; text-align: center;">
                                <div style="display: flex; gap: 8px; justify-content: center;">
                                    <button class="btn btn-sm btn-secondary" @click="alert('查看功能开发中')">
                                        查看
                                    </button>
                                    <button class="btn btn-sm btn-danger" @click="deleteOrder(order)">
                                        删除
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div v-if="getTotalPages() > 1" style="margin-top: 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                <div style="color: #64748b;">
                    共 {{ searchOrders().length }} 条，第 {{ currentPage }}/{{ getTotalPages() }} 页
                </div>
                <div style="display: flex; gap: 8px; align-items: center;">
                    <button class="btn btn-sm btn-secondary" @click="changePage(currentPage - 1)" :disabled="currentPage === 1">
                        上一页
                    </button>
                    <div style="display: flex; gap: 4px;">
                        <button
                            v-for="page in getTotalPages()"
                            :key="page"
                            class="btn btn-sm"
                            :class="{ 'btn-primary': currentPage === page, 'btn-secondary': currentPage !== page }"
                            @click="changePage(page)"
                        >
                            {{ page }}
                        </button>
                    </div>
                    <button class="btn btn-sm btn-secondary" @click="changePage(currentPage + 1)" :disabled="currentPage === getTotalPages()">
                        下一页
                    </button>
                </div>
            </div>
        </div>

        <div style="text-align: center; margin-top: 24px;">
            <button class="btn btn-secondary" @click="router.push('/')">
                返回首页
            </button>
        </div>
    </div>
</template>
