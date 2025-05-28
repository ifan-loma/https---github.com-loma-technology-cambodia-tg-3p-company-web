<script setup lang="ts">
const list = ref([{
  date: '2025-05-05 13:19:26',
  title: 'Dear members: DG Live [Flagship Hall] Three Card D19 table, game number: 250505Z010481, due to dealer error, the game has been cancelled, we deeply apologize for the inconvenience caused to you, thank you!',
  status: 0,
}, {
  date: '2025-05-05 13:19:26',
  title: 'Dear members: DG Live [Flagship Hall] Three Card D19 table, game number: 250505Z010481, due to dealer error, the game has been cancelled, we deeply apologize for the inconvenience caused to you, thank you!',
  status: 0,
}, {
  date: '2025-05-05 13:19:26',
  title: 'Dear members: DG Live [Flagship Hall] Three Card D19 table, game number: 250505Z010481, due to dealer error, the game has been cancelled, we deeply apologize for the inconvenience caused to you, thank you!',
  status: 0,
}, {
  date: '2025-05-05 13:19:26',
  title: 'Dear members: DG Live [Flagship Hall] Three Card D19 table, game number: 250505Z010481, due to dealer error, the game has been cancelled, we deeply apologize for the inconvenience caused to you, thank you!',
  status: 0,
}, {
  date: '2025-05-05 13:19:26',
  title: 'Dear members: DG Live [Flagship Hall] Three Card D19 table, game number: 250505Z010481, due to dealer error, the game has been cancelled, we deeply apologize for the inconvenience caused to you, thank you!',
  status: 0,
}, {
  date: '2025-05-05 13:19:26',
  title: 'Dear members: DG Live [Flagship Hall] Three Card D19 table, game number: 250505Z010481, due to dealer error, the game has been cancelled, we deeply apologize for the inconvenience caused to you, thank you!',
  status: 0,
}, {
  date: '2025-05-05 13:19:26',
  title: 'Dear members: DG Live [Flagship Hall] Three Card D19 table, game number: 250505Z010481, due to dealer error, the game has been cancelled, we deeply apologize for the inconvenience caused to you, thank you!',
  status: 0,
}])

function changePage(page: number, size: number) {
  console.error(page, size)
}
</script>

<template>
  <AppMain>
    <div>
      <div class="text-16px font-500 mb-10px">
        Agent: DG02410201SUB88
      </div>
      <n-grid cols="4" x-gap="10" y-gap="10" item-responsive responsive="screen">
        <n-gi class="p-15px bg-blue-200 rounded-10px h-80px text-black overflow-hidden min-w-280px" span="xs:4 s:4 m:2 l:2 xl:1 xxl:1">
          <div>
            Total Profit
          </div>
          <div class="flex items-center justify-between">
            <div class="text-24px font-500">
              $200000.00
            </div>
            <div class="flex items-center text-12px font-400">
              <span>+11.01%</span>
              <nova-icon icon="hugeicons:trade-up" color="#000" :size="16" />
            </div>
          </div>
        </n-gi>
        <n-gi class="p-15px bg-orange-200 rounded-10px h-80px text-black min-w-280px" span="xs:4 s:4 m:2 l:2 xl:1 xxl:1">
          <div>
            Total Members
          </div>
          <div class="flex items-center justify-between">
            <div class="text-24px font-500">
              200.00
            </div>
            <div class="flex items-center text-12px font-400">
              <span>+11.01%</span>
              <nova-icon icon="hugeicons:trade-up" color="#000" :size="16" />
            </div>
          </div>
        </n-gi>
        <n-gi class="p-15px bg-green-200 rounded-10px h-80px text-black min-w-280px" span="xs:4 s:4 m:2 l:2 xl:1 xxl:1">
          <div>
            Active Members1
          </div>
          <div class="flex items-center justify-between">
            <div class="text-24px font-500">
              200.00
            </div>
            <div class="flex items-center text-12px font-400">
              <span>+11.01%</span>
              <nova-icon icon="hugeicons:trade-up" color="#000" :size="16" />
            </div>
          </div>
        </n-gi>
        <n-gi class="p-15px bg-purple-200 rounded-10px h-80px text-black min-w-280px" span="xs:4 s:4 m:2 l:2 xl:1 xxl:1">
          <div>
            Best performing member
          </div>
          <div class="flex items-center justify-between">
            <div class="text-20px font-500">
              M213531758080421F0DH
            </div>
          </div>
        </n-gi>
      </n-grid>

      <div class="my-10px text-16px font-500">
        Latest Announcement
      </div>

      <div>
        <!-- START -->
        <div v-for="(item, index) in list" :key="index" class="flex border-b-1  border-gray-200  py-6px">
          <div class="mr-10px">
            <n-button type="primary" circle secondary>
              <template #icon>
                <nova-icon icon="material-symbols:sound-detection-loud-sound" />
              </template>
            </n-button>
          </div>
          <div>
            <div class="mb-5px text-12px font-700">
              {{ item.date }}
            </div>
            <div class="text-dark-100">
              <n-ellipsis :line-clamp="2">
                {{ item.title }}
              </n-ellipsis>
            </div>
          </div>
        </div>
        <!-- END -->
      </div>
      <div class="mt-25px flex justify-end">
        <Pagination :count="100" @change="changePage" />
      </div>
    </div>
  </AppMain>
</template>
