<script setup>
import { ref, onMounted } from 'vue'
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
        const response = await fetch('http://127.0.0.1:5002/api/order')
        if (!response.ok) {
            throw new Error('获取订单数据失败')
        }
        const data = await response.json()      
        orders.value = data.value || []
        totalOrders.value = orders.value.length
    } catch (error) {
        console.error('加载订单失败:', error)
        orders.value = []
    } finally {
        loading.value = false
    }
}

const searchOrders = () => {
    const keyword = searchKeyword.value.toLowerCase()
    return orders.value.filter(order => 
        order.customer_name.toLowerCase().includes(keyword) ||
        order.product_name.toLowerCase().includes(keyword) ||
        order.id.toString().includes(keyword) ||
        (order.delivery_address && order.delivery_address.toLowerCase().includes(keyword))
    )
}

const getPagedOrders = () => {
    const filteredOrders = searchOrders()
    const start = (currentPage.value - 1) * pageSize.value
    const end = start + pageSize.value
    return filteredOrders.slice(start, end)
}

const getTotalPages = () => {
    const filteredOrders = searchOrders()
    return Math.ceil(filteredOrders.length / pageSize.value)
}

const changePage = (page) => {
    currentPage.value = page
}

const viewOrder = (order) => {
    alert(`查看订单详情：订单号 ${order.id}`)
}

const editOrder = (order) => {
    alert(`编辑订单：订单号 ${order.id}`)
}

const deleteOrder = async (order) => {
    if (!confirm(`确定删除订单 ${order.id} 吗？`)) {
        return
    }
    
    try {
        const response = await fetch(`http://127.0.0.1:5002/api/orders/${order.id}`, {
            method: 'DELETE'
        })
        
        if (!response.ok) {
            throw new Error('删除订单失败')
        }
        
        // 删除成功后重新加载订单数据
        await loadOrders()
    } catch (error) {
        console.error('删除订单失败:', error)
        alert('删除订单失败，请稍后重试')
    }
}

const deleteAllOrders = async () => {
    if (!confirm('确定删除所有订单吗？此操作不可恢复！')) {
        return
    }
    
    try {
        const response = await fetch('http://127.0.0.1:5002/api/orders', {
            method: 'DELETE'
        })
        
        if (!response.ok) {
            throw new Error('删除所有订单失败')
        }
        
        // 删除成功后重新加载订单数据
        await loadOrders()
        alert('所有订单删除成功')
    } catch (error) {
        console.error('删除所有订单失败:', error)
        alert('删除所有订单失败，请稍后重试')
    }
}

onMounted(() => {
    loadOrders()
})
</script>

<template>
    <div>
        <div class="floating-ball"></div>
        <div class="floating-ball"></div>
        <div class="floating-ball"></div>
        <div class="floating-ball"></div>
        
        <div class="container">
            <header>
                <h1>📋 订单管理</h1>
                <p>管理所有球星U盘定制订单</p>
            </header>
            
            <div class="card">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; gap: 15px;">
                    <div style="flex: 1; max-width: 400px;">
                        <input
                            type="text"
                            v-model="searchKeyword"
                            placeholder="搜索订单（客户姓名、产品名称、订单号）"
                            style="width: 100%; padding: 12px 16px; border: 2px solid #4ecdc4; border-radius: 25px; font-size: 1rem;"
                        >
                    </div>
                    <div style="display: flex; gap: 15px;">
                        <button 
                            class="btn btn-danger"
                            @click="deleteAllOrders"
                            :disabled="orders.length === 0"
                            style="padding: 12px 30px; font-size: 1.1rem;"
                        >
                            🗑️ 全部删除
                        </button>
                        <button 
                            class="btn btn-primary"
                            @click="router.push('/voice-recognition')"
                            style="padding: 12px 30px; font-size: 1.1rem;"
                        >
                            🆕 新建订单
                        </button>
                    </div>
                </div>
                
                <div style="overflow-x: auto;">
                    <table style="width: 100%; border-collapse: collapse; background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);">
                        <thead>
                            <tr style="background: linear-gradient(135deg, #4ecdc4, #44a08d); color: white;">
                                <th style="padding: 15px; text-align: center; font-weight: bold;">订单号</th>
                                <th style="padding: 15px; text-align: center; font-weight: bold;">客户姓名</th>
                                <th style="padding: 15px; text-align: center; font-weight: bold;">产品名称</th>
                                <th style="padding: 15px; text-align: center; font-weight: bold;">制作数量</th>
                                <th style="padding: 15px; text-align: center; font-weight: bold;">送货地址</th>
                                <th style="padding: 15px; text-align: center; font-weight: bold;">订单时间</th>
                                <th style="padding: 15px; text-align: center; font-weight: bold;">操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr 
                                v-for="order in getPagedOrders()" 
                                :key="order.id"
                                style="border-bottom: 1px solid #f0f0f0; transition: all 0.3s ease;"
                                :style="{ backgroundColor: order.id % 2 === 0 ? '#fafafa' : 'white' }"
                            >
                                <td style="padding: 15px; text-align: center;">{{ order.id }}</td>
                                <td style="padding: 15px; text-align: center;">{{ order.customer_name }}</td>
                                <td style="padding: 15px; text-align: center;">{{ order.product_name }}</td>
                                <td style="padding: 15px; text-align: center;">{{ order.production_quantity || 1 }}</td>
                                <td style="padding: 15px; text-align: center;">{{ order.delivery_address || '无' }}</td>
                                <td style="padding: 15px; text-align: center;">{{ order.order_time }}</td>
                                <td style="padding: 15px; text-align: center;">
                                    <div style="display: flex; gap: 8px; justify-content: center;">
                                        <button 
                                            class="btn btn-sm btn-primary"
                                            @click="viewOrder(order)"
                                            style="padding: 6px 12px; font-size: 0.9rem;"
                                        >
                                            查看
                                        </button>
                                        <button 
                                            class="btn btn-sm btn-secondary"
                                            @click="editOrder(order)"
                                            style="padding: 6px 12px; font-size: 0.9rem;"
                                        >
                                            编辑
                                        </button>
                                        <button 
                                            class="btn btn-sm btn-danger"
                                            @click="deleteOrder(order)"
                                            style="padding: 6px 12px; font-size: 0.9rem;"
                                        >
                                            删除
                                        </button>
                                    </div>
                                </td>
                            </tr>
                            <tr v-if="getPagedOrders().length === 0">
                                <td colspan="7" style="padding: 40px; text-align: center; color: #666;">
                                    {{ loading ? '加载中...' : '暂无订单数据' }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                
                <div style="margin-top: 30px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px;">
                    <div style="color: #666;">
                        共 {{ searchOrders().length }} 条订单，当前第 {{ currentPage }}/{{ getTotalPages() }} 页
                    </div>
                    <div style="display: flex; gap: 8px; align-items: center;">
                        <button 
                            class="btn btn-sm"
                            @click="changePage(currentPage - 1)"
                            :disabled="currentPage === 1"
                            style="padding: 8px 16px;"
                        >
                            上一页
                        </button>
                        <button 
                            v-for="page in getTotalPages()" 
                            :key="page"
                            class="btn btn-sm"
                            @click="changePage(page)"
                            :style="{ 
                                backgroundColor: currentPage === page ? '#4ecdc4' : 'white',
                                color: currentPage === page ? 'white' : '#333',
                                fontWeight: currentPage === page ? 'bold' : 'normal'
                            }"
                            style="padding: 8px 16px; min-width: 40px;"
                        >
                            {{ page }}
                        </button>
                        <button 
                            class="btn btn-sm"
                            @click="changePage(currentPage + 1)"
                            :disabled="currentPage === getTotalPages()"
                            style="padding: 8px 16px;"
                        >
                            下一页
                        </button>
                    </div>
                </div>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
                <button class="btn btn-secondary" @click="router.push('/')">返回首页</button>
            </div>
        </div>
    </div>
</template>