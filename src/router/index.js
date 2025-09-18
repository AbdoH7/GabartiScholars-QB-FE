import { createRouter, createWebHistory } from "vue-router";
import UploadCsv from "@/views/UploadCsv.vue";
import Home from "@/views/Home.vue";
import QuestionsByTags from "@/views/QuestionsByTags.vue";
import JobsList from "@/views/JobsList.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
    {
        path: '/',
        name:'home',
        component: Home
    },

    {
        path:'/Upload',
        name: 'UploadFile',
        component: UploadCsv
    },
    {
        path:'/QuestionsByTags',
        name: 'viewQbyTags',
        component: QuestionsByTags
    },
    {
        path:'/QuestionsByTags/:id',
        name: 'viewQbyJobid',
        component: QuestionsByTags
    },
    {
        path:'/JobsList',
        name: 'jobsList',
        component: JobsList
    },
    ]
});
export default router;