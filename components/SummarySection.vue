<script setup>
</script>

<template>
    <div class="layout-summary-container">
        <div class="layout-summary">
            <div class="summary-title">
                <span class="line-zero">지구뉴스의 미션</span>
            </div>
            <div class="summary-contents">
                <span class="line">지구뉴스는 전 세계의 중요한 이슈들을 신속하고 정확하게 전달하는 것을 전문으로 합니다. 정치, 사회, 문화, 그리고 유명 인사들의 소식까지, 다양한 분야의 뉴스를 다룹니다.&nbsp</span>
                <span class="line">최신 기술과 직관적인 디자인을 활용하여 독자에게 신뢰성 높은 정보를 제공합니다. 우리는 공정하고 깊이 있는 분석을 통해, 독자들이 더 나은 결정을 내릴 수 있도록 돕고 있습니다.&nbsp</span>
                <span class="line">지구뉴스는 독자들에게 가치 있는 뉴스 경험을 제공하며, 시의적절하고 의미 있는 소식을 전합니다.</span>
            </div>
        </div>
    </div>
</template>

<style scoped>
@keyframes slideUp {
    0% {
        transform: translateY(50px);
        opacity: 0;
    }
    100% {
        transform: translateY(0);
        opacity: 1;
    }
}

.layout-summary-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 28rem;
    width: 100%;
    padding: 3rem 10rem;
    background-color: #f2f2f2;
    color: #515151;

    .layout-summary {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
        animation: slideUp 0.8s ease-out;
        z-index: 1;

        .summary-title {
            display: flex;
            flex-direction: column;
            justify-content: center;
            font-family: PoppinsSemiBold;
            font-size: 1.7rem;
        }

        .line-zero {
            margin-bottom: 2rem;
        }

        .summary-contents {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            font-size: 1rem;
        }

        .summary-contents > span {
            display: block;
            
        }

        .line {
            width: 100%;
            margin-bottom: 2rem;
        }
    }

    
}


@media (max-width: 1024px) {
    .layout-summary-container {
        height: 33rem;
        padding: 3.5rem 3.5rem;


        .layout-summary {
            width: 100%;

            .summary-title {
                font-size: 2.1rem;
            }
            
            .line {
                margin-bottom: 1.8rem;
            }
        }     
    }
}


@media (max-width: 450px) {
    .layout-summary-container {
        height: 38rem;
        padding: 1.5rem 1.2rem;

        .layout-summary {
            .summary-title {
                justify-content: start;
            }

            .line-zero {
                margin-bottom: 1rem;
            }

            .summary-title {
                font-size: 1.4rem;
            }
            
            .summary-contents {
                font-size: 1rem;
            }
        }
    }
}

@media (max-width: 300px) {
    .layout-summary-container {
        height: 45rem;
    }
}

@media (max-width: 200px) {
    .layout-summary-container {
        height: 55rem;
    }
}


@media (max-width: 180px) {
    .layout-summary-container {
        height: 60rem;
    }
}


</style>