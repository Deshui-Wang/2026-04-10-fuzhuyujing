import { createRouter, createWebHashHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Sniffer from '../views/Sniffer.vue'
import Workflow from '../views/Workflow.vue'
import Defense from '../views/Defense.vue'

const routes = [
    { path: '/', component: Dashboard, name: 'Dashboard' },
    { path: '/sniffer', component: Sniffer, name: 'Sniffer' },
    { path: '/workflow', component: Workflow, name: 'Workflow' },
    { path: '/defense', component: Defense, name: 'Defense' },
    { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
    history: createWebHashHistory(),
    routes
})

export default router
